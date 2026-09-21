namespace DotnetLearnPortal.Api.Models;

public class CourseModule
{
    public string Id { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string Icon { get; set; } = "Code";
    public int Order { get; set; }
    public string Difficulty { get; set; } = "Beginner";
    public int EstimatedMinutes { get; set; } = 20;
    public string Category { get; set; } = "Language Fundamentals";
    public List<Lesson> Lessons { get; set; } = new();
    public List<QuizQuestion> Quizzes { get; set; } = new();
    public List<Flashcard> Flashcards { get; set; } = new();
    public List<DragDropChallenge> DragDropChallenges { get; set; } = new();
    public PrintableCheatsheet? Cheatsheet { get; set; }
}

public class Lesson
{
    public string Id { get; set; } = string.Empty;
    public string ModuleId { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string Summary { get; set; } = string.Empty;
    public int Order { get; set; }
    public string BeginnerAnalogy { get; set; } = string.Empty;
    public string MemoryTrick { get; set; } = string.Empty;
    public string BlackAndWhiteDiagramSvg { get; set; } = string.Empty;
    public string StarterCode { get; set; } = string.Empty;
    public List<string> ExplanationSteps { get; set; } = new();
    public LearningGuide? LearningGuide { get; set; }
}

public class LearningGuide
{
    public List<string> Objectives { get; set; } = new();
    public List<string> Prerequisites { get; set; } = new();
    public List<LessonVocabulary> Vocabulary { get; set; } = new();
    public List<LessonSection> Sections { get; set; } = new();
    public string ExpectedOutput { get; set; } = string.Empty;
    public LessonPractice Practice { get; set; } = new();
    public List<string> CommonMistakes { get; set; } = new();
    public string RunMode { get; set; } = "studio";
    public string CodeLanguage { get; set; } = "C#";
    public List<string> SetupInstructions { get; set; } = new();
    public List<LessonSource> Sources { get; set; } = new();
}

public class LessonVocabulary
{
    public string Term { get; set; } = string.Empty;
    public string Meaning { get; set; } = string.Empty;
}

public class LessonSection
{
    public string Title { get; set; } = string.Empty;
    public List<string> Paragraphs { get; set; } = new();
}

public class LessonPractice
{
    public string Task { get; set; } = string.Empty;
    public string Hint { get; set; } = string.Empty;
    public string Solution { get; set; } = string.Empty;
}

public class LessonSource
{
    public string Title { get; set; } = string.Empty;
    public string Chapter { get; set; } = string.Empty;
    public string PdfPages { get; set; } = string.Empty;
    public string? Url { get; set; }
}

public class QuizQuestion
{
    public string Id { get; set; } = string.Empty;
    public string QuestionText { get; set; } = string.Empty;
    public List<string> Options { get; set; } = new();
    public int CorrectAnswerIndex { get; set; }
    public string Explanation { get; set; } = string.Empty;
}

public class Flashcard
{
    public string Id { get; set; } = string.Empty;
    public string Front { get; set; } = string.Empty;
    public string Back { get; set; } = string.Empty;
    public string Category { get; set; } = "General";
}

public class DragDropChallenge
{
    public string Id { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string TargetSnippet { get; set; } = string.Empty;
    public List<CodeBlockItem> AvailableBlocks { get; set; } = new();
    public string Hint { get; set; } = string.Empty;
}

public class CodeBlockItem
{
    public string Id { get; set; } = string.Empty;
    public string Content { get; set; } = string.Empty;
    public int CorrectOrder { get; set; }
}

public class PrintableCheatsheet
{
    public string ModuleId { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string Summary { get; set; } = string.Empty;
    public List<string> KeyConcepts { get; set; } = new();
    public List<string> CodeSnippets { get; set; } = new();
}
