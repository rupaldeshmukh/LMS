using DotnetLearnPortal.Api.Services;
using Xunit;

namespace DotnetLearnPortal.Tests;

public class CompilerServiceTests
{
    private readonly RoslynCompilerService _compiler = new();
    private readonly CodeExecutionService _executor;

    public CompilerServiceTests()
    {
        _executor = new CodeExecutionService(_compiler);
    }

    [Fact]
    public void AnalyzeCode_Returns_ValidTokens_Ast_And_Il()
    {
        string code = "int x = 42;\nConsole.WriteLine(x);";
        var analysis = _compiler.AnalyzeCode(code);

        Assert.NotNull(analysis);
        Assert.NotEmpty(analysis.Tokens);
        Assert.NotNull(analysis.AstRoot);
        Assert.NotEmpty(analysis.IlInstructions);
        Assert.NotEmpty(analysis.PipelineSteps);
        Assert.NotEmpty(analysis.MemorySimulation.StackFrames);
    }

    [Fact]
    public async Task ExecuteCode_Runs_And_CapturesStdout()
    {
        string code = "Console.WriteLine(\"Testing Roslyn Runner!\");";
        var result = await _executor.ExecuteAsync(code);

        Assert.True(result.Success);
        Assert.Contains("Testing Roslyn Runner!", result.Stdout);
        Assert.True(result.ExecutionTimeMs >= 0);
    }

    [Fact]
    public async Task ExecuteCode_Captures_Diagnostics_On_SyntaxError()
    {
        string code = "int a = ;"; // syntax error
        var result = await _executor.ExecuteAsync(code);

        Assert.False(result.Success);
        Assert.NotEmpty(result.Diagnostics);
    }
}

public class CurriculumServiceTests
{
    private readonly CurriculumService _curriculum = new();

    [Fact]
    public void GetAllModules_Returns_34_Modules()
    {
        var modules = _curriculum.GetAllModules();
        Assert.Equal(34, modules.Count);
    }

    [Fact]
    public void Modules_Contain_Quizzes_Flashcards_And_Challenges()
    {
        var ch1 = _curriculum.GetModuleById("ch1");
        Assert.NotNull(ch1);
        Assert.NotEmpty(ch1.Lessons);
        Assert.NotEmpty(ch1.Quizzes);
        Assert.NotEmpty(ch1.Flashcards);
        Assert.NotEmpty(ch1.DragDropChallenges);
        Assert.NotNull(ch1.Cheatsheet);

        var tsCh1 = _curriculum.GetModuleById("ts_ch1");
        Assert.NotNull(tsCh1);
        Assert.Equal("TS 1: Modern Tools, CPM & Environment", tsCh1.Title);
        Assert.NotEmpty(tsCh1.Quizzes);
        Assert.NotEmpty(tsCh1.Flashcards);

        var tsCh19 = _curriculum.GetModuleById("ts_ch19");
        Assert.NotNull(tsCh19);
        Assert.Equal("TS 19: Career, Teamwork & 60 Interview Q&As", tsCh19.Title);
        Assert.NotEmpty(tsCh19.Quizzes);
        Assert.NotEmpty(tsCh19.Flashcards);
        Assert.NotEmpty(tsCh19.DragDropChallenges);
        Assert.NotNull(tsCh19.Cheatsheet);
    }
}
