using DotnetLearnPortal.Api.Models;

namespace DotnetLearnPortal.Api.Services;

public interface ICurriculumService
{
    List<CourseModule> GetAllModules();
    CourseModule? GetModuleById(string id);
    Lesson? GetLessonById(string moduleId, string lessonId);
    List<QuizQuestion> GetQuizzesByModule(string moduleId);
    List<Flashcard> GetFlashcardsByModule(string moduleId);
    List<DragDropChallenge> GetChallengesByModule(string moduleId);
    PrintableCheatsheet? GetCheatsheetByModule(string moduleId);
}
