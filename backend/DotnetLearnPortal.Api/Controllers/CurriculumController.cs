using DotnetLearnPortal.Api.Models;
using DotnetLearnPortal.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace DotnetLearnPortal.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CurriculumController : ControllerBase
{
    private readonly ICurriculumService _curriculumService;

    public CurriculumController(ICurriculumService curriculumService)
    {
        _curriculumService = curriculumService;
    }

    [HttpGet("modules")]
    public ActionResult<List<CourseModule>> GetModules()
    {
        return Ok(_curriculumService.GetAllModules());
    }

    [HttpGet("modules/{id}")]
    public ActionResult<CourseModule> GetModule(string id)
    {
        var module = _curriculumService.GetModuleById(id);
        if (module == null) return NotFound(new { Message = $"Module '{id}' not found." });
        return Ok(module);
    }

    [HttpGet("modules/{moduleId}/lessons/{lessonId}")]
    public ActionResult<Lesson> GetLesson(string moduleId, string lessonId)
    {
        var lesson = _curriculumService.GetLessonById(moduleId, lessonId);
        if (lesson == null) return NotFound(new { Message = $"Lesson '{lessonId}' not found in module '{moduleId}'." });
        return Ok(lesson);
    }

    [HttpGet("quizzes/{moduleId}")]
    public ActionResult<List<QuizQuestion>> GetQuizzes(string moduleId)
    {
        return Ok(_curriculumService.GetQuizzesByModule(moduleId));
    }

    [HttpGet("flashcards/{moduleId}")]
    public ActionResult<List<Flashcard>> GetFlashcards(string moduleId)
    {
        return Ok(_curriculumService.GetFlashcardsByModule(moduleId));
    }

    [HttpGet("challenges/{moduleId}")]
    public ActionResult<List<DragDropChallenge>> GetChallenges(string moduleId)
    {
        return Ok(_curriculumService.GetChallengesByModule(moduleId));
    }

    [HttpGet("cheatsheet/{moduleId}")]
    public ActionResult<PrintableCheatsheet> GetCheatsheet(string moduleId)
    {
        var sheet = _curriculumService.GetCheatsheetByModule(moduleId);
        if (sheet == null) return NotFound(new { Message = $"Cheatsheet for module '{moduleId}' not found." });
        return Ok(sheet);
    }
}
