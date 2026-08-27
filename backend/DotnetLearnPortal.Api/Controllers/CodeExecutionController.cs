using DotnetLearnPortal.Api.Models;
using DotnetLearnPortal.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace DotnetLearnPortal.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CodeExecutionController : ControllerBase
{
    private readonly ICodeExecutionService _executionService;
    private readonly IRoslynCompilerService _roslynCompilerService;

    public CodeExecutionController(
        ICodeExecutionService executionService,
        IRoslynCompilerService roslynCompilerService)
    {
        _executionService = executionService;
        _roslynCompilerService = roslynCompilerService;
    }

    [HttpPost("run")]
    public async Task<ActionResult<ExecutionResult>> RunCode([FromBody] ExecuteCodeRequest request, CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(request.Code))
        {
            return BadRequest(new { Message = "Source code cannot be empty." });
        }

        var result = await _executionService.ExecuteAsync(request.Code, cancellationToken);
        return Ok(result);
    }

    [HttpPost("analyze")]
    public ActionResult<CodeAnalysisResult> AnalyzeCode([FromBody] ExecuteCodeRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Code))
        {
            return BadRequest(new { Message = "Source code cannot be empty." });
        }

        var analysis = _roslynCompilerService.AnalyzeCode(request.Code);
        return Ok(analysis);
    }
}
