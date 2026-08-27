namespace DotnetLearnPortal.Api.Models;

public class UserProfile
{
    public string Id { get; set; } = "user_default";
    public string Name { get; set; } = "Alex Rivera";
    public string Email { get; set; } = "alex.rivera@student.dotnet.edu";
    public string Avatar { get; set; } = "🎓";
    public string Role { get; set; } = "C# Explorer";
    public int TotalXp { get; set; } = 420;
    public int CurrentStreak { get; set; } = 5;
    public int BestStreak { get; set; } = 12;
    public HashSet<string> CompletedLessonIds { get; set; } = new() { "mod1_less1", "mod1_less2" };
    public HashSet<string> CompletedQuizIds { get; set; } = new() { "mod1_quiz1" };
    public HashSet<string> CompletedChallengeIds { get; set; } = new() { "mod1_chal1" };
    public HashSet<string> BookmarkedLessonIds { get; set; } = new() { "mod2_less1", "mod5_less1" };
    public List<Badge> Badges { get; set; } = new();
    public DateTime JoinedDate { get; set; } = DateTime.UtcNow.AddDays(-14);
    public DateTime LastActiveDate { get; set; } = DateTime.UtcNow;
    public StudentMilestones Milestones { get; set; } = new();
}

public class Badge
{
    public string Id { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string Icon { get; set; } = "🏆";
    public string Category { get; set; } = "General"; // Basics, Memory, OOP, Concurrency, Master
    public int XpReward { get; set; } = 100;
    public bool IsUnlocked { get; set; }
    public DateTime? UnlockedAt { get; set; }
    public string Criteria { get; set; } = string.Empty;
}

public class StudentMilestones
{
    public int SyntaxMasteryPercentage { get; set; } = 65;
    public int MemoryManagementPercentage { get; set; } = 40;
    public int OopProficiencyPercentage { get; set; } = 50;
    public int ConcurrencyProficiencyPercentage { get; set; } = 25;
    public int RuntimeArchitecturePercentage { get; set; } = 30;
    public int TotalCodeRuns { get; set; } = 28;
    public int TotalChallengesSolved { get; set; } = 6;
}

public class LeaderboardEntry
{
    public int Rank { get; set; }
    public string UserId { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string Avatar { get; set; } = "🚀";
    public string Title { get; set; } = "C# Apprentice";
    public int TotalXp { get; set; }
    public int LessonsCompleted { get; set; }
    public int BadgesCount { get; set; }
    public int StreakDays { get; set; }
    public bool IsCurrentUser { get; set; }
}

public class ProgressUpdateRequest
{
    public string? UserId { get; set; }
    public string? LessonId { get; set; }
    public string? QuizId { get; set; }
    public string? ChallengeId { get; set; }
    public int XpEarned { get; set; } = 10;
}

public class BookmarkToggleRequest
{
    public string? UserId { get; set; }
    public string LessonId { get; set; } = string.Empty;
}

public class StudentPersona
{
    public string Id { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Role { get; set; } = string.Empty;
    public string Avatar { get; set; } = string.Empty;
    public int TotalXp { get; set; }
    public int StreakDays { get; set; }
    public string Bio { get; set; } = string.Empty;
}
