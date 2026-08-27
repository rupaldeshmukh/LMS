using System.Collections.Concurrent;
using DotnetLearnPortal.Api.Models;

namespace DotnetLearnPortal.Api.Services;

public class UserService : IUserService
{
    private readonly ConcurrentDictionary<string, UserProfile> _profiles = new();
    private readonly List<Badge> _allBadges;
    private readonly List<StudentPersona> _personas;

    public UserService()
    {
        _allBadges = InitializeBadges();
        _personas = InitializePersonas();

        // Seed default profile
        var defaultProfile = CreateDefaultProfile("user_alex", "Alex Rivera", "alex.rivera@student.dotnet.edu", "🎓", "C# Explorer", 420, 5);
        _profiles[defaultProfile.Id] = defaultProfile;
    }

    public UserProfile GetUserProfile(string userId)
    {
        if (string.IsNullOrEmpty(userId)) userId = "user_alex";
        return _profiles.GetOrAdd(userId, id => CreateDefaultProfile(id, "Student", "student@dotnet.edu", "💻", "Learner", 50, 1));
    }

    public UserProfile UpdateProgress(ProgressUpdateRequest request)
    {
        var userId = string.IsNullOrEmpty(request.UserId) ? "user_alex" : request.UserId;
        var profile = GetUserProfile(userId);

        if (!string.IsNullOrEmpty(request.LessonId))
        {
            profile.CompletedLessonIds.Add(request.LessonId);
        }

        if (!string.IsNullOrEmpty(request.QuizId))
        {
            profile.CompletedQuizIds.Add(request.QuizId);
        }

        if (!string.IsNullOrEmpty(request.ChallengeId))
        {
            profile.CompletedChallengeIds.Add(request.ChallengeId);
            profile.Milestones.TotalChallengesSolved++;
        }

        profile.TotalXp += Math.Max(5, request.XpEarned);
        profile.Milestones.TotalCodeRuns++;
        profile.LastActiveDate = DateTime.UtcNow;

        EvaluateBadges(profile);
        UpdateMilestonePercentages(profile);

        return profile;
    }

    public UserProfile ToggleBookmark(BookmarkToggleRequest request)
    {
        var userId = string.IsNullOrEmpty(request.UserId) ? "user_alex" : request.UserId;
        var profile = GetUserProfile(userId);

        if (profile.BookmarkedLessonIds.Contains(request.LessonId))
        {
            profile.BookmarkedLessonIds.Remove(request.LessonId);
        }
        else
        {
            profile.BookmarkedLessonIds.Add(request.LessonId);
        }

        return profile;
    }

    public List<Badge> GetAllBadges() => _allBadges;

    public List<StudentPersona> GetAvailablePersonas() => _personas;

    public UserProfile SwitchPersona(string personaId)
    {
        var persona = _personas.FirstOrDefault(p => p.Id == personaId) ?? _personas.First();
        var profile = CreateDefaultProfile(persona.Id, persona.Name, persona.Email, persona.Avatar, persona.Role, persona.TotalXp, persona.StreakDays);
        _profiles[persona.Id] = profile;
        return profile;
    }

    public List<LeaderboardEntry> GetLeaderboard()
    {
        var entries = new List<LeaderboardEntry>
        {
            new LeaderboardEntry { Rank = 1, UserId = "user_taylor", Name = "Taylor Reed", Avatar = "⚡", Title = "Full-Stack .NET 9 Specialist", TotalXp = 1950, LessonsCompleted = 15, BadgesCount = 12, StreakDays = 21 },
            new LeaderboardEntry { Rank = 2, UserId = "user_jordan", Name = "Jordan Chen", Avatar = "🛠️", Title = "EF Core & LINQ Alchemist", TotalXp = 1240, LessonsCompleted = 10, BadgesCount = 8, StreakDays = 12 },
            new LeaderboardEntry { Rank = 3, UserId = "user_alex", Name = "Alex Rivera", Avatar = "🎓", Title = "C# 13 Explorer", TotalXp = _profiles.TryGetValue("user_alex", out var p) ? p.TotalXp : 420, LessonsCompleted = p?.CompletedLessonIds.Count ?? 4, BadgesCount = p?.Badges.Count(b => b.IsUnlocked) ?? 3, StreakDays = 5, IsCurrentUser = true },
            new LeaderboardEntry { Rank = 4, UserId = "user_maya", Name = "Maya Patel", Avatar = "🌟", Title = "Blazor UI Architect", TotalXp = 780, LessonsCompleted = 6, BadgesCount = 5, StreakDays = 6 },
            new LeaderboardEntry { Rank = 5, UserId = "user_liam", Name = "Liam Novak", Avatar = "🚀", Title = "Minimal API Engineer", TotalXp = 540, LessonsCompleted = 4, BadgesCount = 3, StreakDays = 3 },
            new LeaderboardEntry { Rank = 6, UserId = "user_sophia", Name = "Sophia Rossi", Avatar = "🎨", Title = "Syntax Craftsman", TotalXp = 320, LessonsCompleted = 2, BadgesCount = 2, StreakDays = 2 }
        };

        return entries.OrderBy(e => e.Rank).ToList();
    }

    private void EvaluateBadges(UserProfile profile)
    {
        foreach (var badge in _allBadges)
        {
            var userBadge = profile.Badges.FirstOrDefault(b => b.Id == badge.Id);
            if (userBadge != null && userBadge.IsUnlocked) continue;

            bool unlock = badge.Id switch
            {
                "badge_first_code" => profile.Milestones.TotalCodeRuns >= 1,
                "badge_stack_master" => profile.CompletedLessonIds.Contains("ch2_less1"),
                "badge_oop_pioneer" => profile.CompletedLessonIds.Contains("ch5_less1"),
                "badge_interfaces" => profile.CompletedLessonIds.Contains("ch6_less1"),
                "badge_aot_master" => profile.CompletedLessonIds.Contains("ch7_less1"),
                "badge_spans_pro" => profile.CompletedLessonIds.Contains("ch8_less1"),
                "badge_efcore_wizard" => profile.CompletedLessonIds.Contains("ch10_less1"),
                "badge_linq_wizard" => profile.CompletedLessonIds.Contains("ch11_less1"),
                "badge_blazor_dev" => profile.CompletedLessonIds.Contains("ch14_less1"),
                "badge_minimal_api" => profile.CompletedLessonIds.Contains("ch15_less1"),
                "badge_git_pro" => profile.CompletedLessonIds.Contains("ts_ch3_less1"),
                "badge_memory_debugger" => profile.CompletedLessonIds.Contains("ts_ch4_less1"),
                "badge_opentelemetry" => profile.CompletedLessonIds.Contains("ts_ch5_less1"),
                "badge_source_gen" => profile.CompletedLessonIds.Contains("ts_ch7_less1"),
                "badge_crypto_shield" => profile.CompletedLessonIds.Contains("ts_ch8_less1"),
                "badge_async_master" => profile.CompletedLessonIds.Contains("ts_ch9_less1"),
                "badge_di_architect" => profile.CompletedLessonIds.Contains("ts_ch10_less1"),
                "badge_testing_mock" => profile.CompletedLessonIds.Contains("ts_ch11_less1"),
                "badge_testcontainers" => profile.CompletedLessonIds.Contains("ts_ch12_less1"),
                "badge_benchmark_pro" => profile.CompletedLessonIds.Contains("ts_ch13_less1"),
                "badge_playwright_ace" => profile.CompletedLessonIds.Contains("ts_ch14_less1"),
                "badge_docker_captain" => profile.CompletedLessonIds.Contains("ts_ch15_less1"),
                "badge_aspire_architect" => profile.CompletedLessonIds.Contains("ts_ch16_less1"),
                "badge_clean_arch" => profile.CompletedLessonIds.Contains("ts_ch18_less1"),
                "badge_interview_ready" => profile.CompletedLessonIds.Contains("ts_ch19_less1"),
                "badge_quiz_ace" => profile.CompletedQuizIds.Count >= 3,
                "badge_puzzle_solver" => profile.CompletedChallengeIds.Count >= 3,
                "badge_streak_fire" => profile.CurrentStreak >= 5,
                "badge_century_club" => profile.TotalXp >= 500,
                "badge_grandmaster" => profile.CompletedLessonIds.Count >= 15,
                "badge_dotnet10_master" => profile.CompletedLessonIds.Count >= 34,
                _ => false
            };

            if (unlock)
            {
                if (userBadge != null)
                {
                    userBadge.IsUnlocked = true;
                    userBadge.UnlockedAt = DateTime.UtcNow;
                }
                else
                {
                    profile.Badges.Add(new Badge
                    {
                        Id = badge.Id,
                        Title = badge.Title,
                        Description = badge.Description,
                        Icon = badge.Icon,
                        Category = badge.Category,
                        XpReward = badge.XpReward,
                        IsUnlocked = true,
                        UnlockedAt = DateTime.UtcNow,
                        Criteria = badge.Criteria
                    });
                }
            }
        }
    }

    private static void UpdateMilestonePercentages(UserProfile profile)
    {
        var completed = profile.CompletedLessonIds;
        profile.Milestones.SyntaxMasteryPercentage = Math.Min(100, completed.Count(id => id.StartsWith("ch1") || id.StartsWith("ch2") || id.StartsWith("ch3") || id.StartsWith("ch4") || id.StartsWith("ts_ch1") || id.StartsWith("ts_ch2")) * 17);
        profile.Milestones.MemoryManagementPercentage = Math.Min(100, completed.Count(id => id.StartsWith("ch2") || id.StartsWith("ch8") || id.StartsWith("ch9") || id.StartsWith("ts_ch4") || id.StartsWith("ts_ch13")) * 20);
        profile.Milestones.OopProficiencyPercentage = Math.Min(100, completed.Count(id => id.StartsWith("ch5") || id.StartsWith("ch6") || id.StartsWith("ts_ch10") || id.StartsWith("ts_ch17") || id.StartsWith("ts_ch18")) * 20);
        profile.Milestones.ConcurrencyProficiencyPercentage = Math.Min(100, completed.Count(id => id.StartsWith("ch11") || id.StartsWith("ch12") || id.StartsWith("ts_ch9") || id.StartsWith("ts_ch16")) * 25);
        profile.Milestones.RuntimeArchitecturePercentage = Math.Min(100, completed.Count(id => id.StartsWith("ch7") || id.StartsWith("ch13") || id.StartsWith("ch14") || id.StartsWith("ch15") || id.StartsWith("ts_ch5") || id.StartsWith("ts_ch15") || id.StartsWith("ts_ch16")) * 15);
    }

    private UserProfile CreateDefaultProfile(string id, string name, string email, string avatar, string role, int xp, int streak)
    {
        var profile = new UserProfile
        {
            Id = id,
            Name = name,
            Email = email,
            Avatar = avatar,
            Role = role,
            TotalXp = xp,
            CurrentStreak = streak,
            BestStreak = Math.Max(streak, 7),
            CompletedLessonIds = new HashSet<string> { "ch1_less1" },
            CompletedQuizIds = new HashSet<string> { "ch1_q1" },
            CompletedChallengeIds = new HashSet<string> { "ch1_c1" },
            BookmarkedLessonIds = new HashSet<string> { "ch2_less1", "ch11_less1", "ts_ch16_less1" },
            Badges = _allBadges.Select(b => new Badge
            {
                Id = b.Id,
                Title = b.Title,
                Description = b.Description,
                Icon = b.Icon,
                Category = b.Category,
                XpReward = b.XpReward,
                Criteria = b.Criteria,
                IsUnlocked = b.Id is "badge_first_code" or "badge_quiz_ace" || (xp > 400 && b.Id == "badge_streak_fire"),
                UnlockedAt = (b.Id is "badge_first_code" or "badge_quiz_ace") ? DateTime.UtcNow.AddDays(-3) : null
            }).ToList(),
            Milestones = new StudentMilestones
            {
                SyntaxMasteryPercentage = 75,
                MemoryManagementPercentage = 50,
                OopProficiencyPercentage = 45,
                ConcurrencyProficiencyPercentage = 30,
                RuntimeArchitecturePercentage = 40,
                TotalCodeRuns = 22,
                TotalChallengesSolved = 4
            }
        };

        return profile;
    }

    private static List<StudentPersona> InitializePersonas()
    {
        return new List<StudentPersona>
        {
            new StudentPersona
            {
                Id = "user_alex",
                Name = "Alex Rivera",
                Email = "alex.rivera@student.dotnet.edu",
                Role = "C# 13 Explorer (Beginner)",
                Avatar = "🎓",
                TotalXp = 420,
                StreakDays = 5,
                Bio = "First-year computer science student learning C# 13 syntax, variables, pattern matching, and memory basics."
            },
            new StudentPersona
            {
                Id = "user_jordan",
                Name = "Jordan Chen",
                Email = "jordan.chen@student.dotnet.edu",
                Role = "EF Core & LINQ Specialist (Intermediate)",
                Avatar = "🛠️",
                TotalXp = 1240,
                StreakDays = 12,
                Bio = "Self-taught developer mastering EF Core 9, LINQ CountBy/AggregateBy, and high-performance Spans."
            },
            new StudentPersona
            {
                Id = "user_taylor",
                Name = "Taylor Reed",
                Email = "taylor.reed@student.dotnet.edu",
                Role = "Full-Stack .NET 10 & Aspire Architect (Advanced)",
                Avatar = "⚡",
                TotalXp = 1950,
                StreakDays = 21,
                Bio = "Deep-diver studying Native AOT, OpenTelemetry, Docker, and .NET Aspire cloud-native solutions."
            },
            new StudentPersona
            {
                Id = "user_guest",
                Name = "Guest Student",
                Email = "guest@student.dotnet.edu",
                Role = "Curious Visitor",
                Avatar = "🌱",
                TotalXp = 0,
                StreakDays = 1,
                Bio = "New learner starting from Chapter 1."
            }
        };
    }

    private static List<Badge> InitializeBadges()
    {
        return new List<Badge>
        {
            new Badge { Id = "badge_first_code", Title = "First Execution", Description = "Run your very first C# program in the online coding editor.", Icon = "⚡", Category = "Basics", XpReward = 50, Criteria = "Execute code 1 time" },
            new Badge { Id = "badge_stack_master", Title = "Speaking C#", Description = "Complete the C# variables, numeric literals, and null safety lesson.", Icon = "📚", Category = "Basics", XpReward = 100, Criteria = "Finish Chapter 2 Lesson" },
            new Badge { Id = "badge_oop_pioneer", Title = "OOP Pioneer", Description = "Create classes with primary constructors and immutable records.", Icon = "🏛️", Category = "OOP", XpReward = 100, Criteria = "Finish Chapter 5 Lesson" },
            new Badge { Id = "badge_interfaces", Title = "Polymorphism Master", Description = "Implement interface contracts and extension methods.", Icon = "🔗", Category = "OOP", XpReward = 120, Criteria = "Finish Chapter 6 Lesson" },
            new Badge { Id = "badge_aot_master", Title = "Native AOT Pioneer", Description = "Understand Ahead-Of-Time compilation and NuGet packaging.", Icon = "📦", Category = "Tooling", XpReward = 150, Criteria = "Finish Chapter 7 Lesson" },
            new Badge { Id = "badge_spans_pro", Title = "Span & Range Pro", Description = "Master zero-allocation ReadOnlySpan and .NET 9 OrderedDictionary.", Icon = "⚡", Category = "Performance", XpReward = 150, Criteria = "Finish Chapter 8 Lesson" },
            new Badge { Id = "badge_efcore_wizard", Title = "EF Core 9 Master", Description = "Query modern relational databases using DbContext and AsNoTracking.", Icon = "💾", Category = "Data", XpReward = 150, Criteria = "Finish Chapter 10 Lesson" },
            new Badge { Id = "badge_linq_wizard", Title = "LINQ Alchemist", Description = "Use .NET 9 CountBy, AggregateBy, and Index methods.", Icon = "🔮", Category = "Data", XpReward = 150, Criteria = "Finish Chapter 11 Lesson" },
            new Badge { Id = "badge_blazor_dev", Title = "Blazor UI Crafter", Description = "Build interactive components with InteractiveAuto render mode.", Icon = "✨", Category = "Web", XpReward = 200, Criteria = "Finish Chapter 14 Lesson" },
            new Badge { Id = "badge_minimal_api", Title = "Minimal API Architect", Description = "Build REST endpoints with Microsoft OpenAPI and HybridCache.", Icon = "🚀", Category = "Services", XpReward = 200, Criteria = "Finish Chapter 15 Lesson" },
            new Badge { Id = "badge_git_pro", Title = "Git & PR Master", Description = "Master Git branching, rebasing, and Pull Request reviews.", Icon = "🌿", Category = "Tooling", XpReward = 120, Criteria = "Finish TS Chapter 3 Lesson" },
            new Badge { Id = "badge_memory_debugger", Title = "Memory Detective", Description = "Profile GC generations, LOH allocations, and dotMemory leak traces.", Icon = "🔍", Category = "Diagnostics", XpReward = 180, Criteria = "Finish TS Chapter 4 Lesson" },
            new Badge { Id = "badge_opentelemetry", Title = "Observability Ace", Description = "Instrument structured logs, ActivitySource tracing, and OTel meters.", Icon = "📊", Category = "Observability", XpReward = 180, Criteria = "Finish TS Chapter 5 Lesson" },
            new Badge { Id = "badge_source_gen", Title = "Source Gen Pioneer", Description = "Write Roslyn IIncrementalGenerator compile-time code generators.", Icon = "⚙️", Category = "Architecture", XpReward = 220, Criteria = "Finish TS Chapter 7 Lesson" },
            new Badge { Id = "badge_crypto_shield", Title = "Cryptography Shield", Description = "Implement AES-GCM encryption, SHA-256 hashing, and JWT security.", Icon = "🛡️", Category = "Security", XpReward = 180, Criteria = "Finish TS Chapter 8 Lesson" },
            new Badge { Id = "badge_async_master", Title = "Concurrency Guru", Description = "Master async state machines, SemaphoreSlim, and Channels.", Icon = "⚡", Category = "Concurrency", XpReward = 200, Criteria = "Finish TS Chapter 9 Lesson" },
            new Badge { Id = "badge_di_architect", Title = "DI & Host Architect", Description = "Configure IServiceCollection lifetimes, Generic Host, and Keyed Services.", Icon = "🧩", Category = "Architecture", XpReward = 150, Criteria = "Finish TS Chapter 10 Lesson" },
            new Badge { Id = "badge_testing_mock", Title = "Unit Test & Mock Ace", Description = "Write parameterized xUnit tests with NSubstitute mocks and Bogus data.", Icon = "🧪", Category = "Testing", XpReward = 150, Criteria = "Finish TS Chapter 11 Lesson" },
            new Badge { Id = "badge_testcontainers", Title = "Testcontainers Pioneer", Description = "Execute integration tests against real Docker database containers.", Icon = "🐳", Category = "Testing", XpReward = 200, Criteria = "Finish TS Chapter 12 Lesson" },
            new Badge { Id = "badge_benchmark_pro", Title = "Benchmark Alchemist", Description = "Measure nanosecond execution and allocations with BenchmarkDotNet.", Icon = "⏱️", Category = "Performance", XpReward = 180, Criteria = "Finish TS Chapter 13 Lesson" },
            new Badge { Id = "badge_playwright_ace", Title = "Playwright E2E Ace", Description = "Automate cross-browser functional testing with Microsoft Playwright.", Icon = "🎭", Category = "Testing", XpReward = 180, Criteria = "Finish TS Chapter 14 Lesson" },
            new Badge { Id = "badge_docker_captain", Title = "Docker Captain", Description = "Build multi-stage Dockerfiles and containerize .NET microservices.", Icon = "🚢", Category = "DevOps", XpReward = 200, Criteria = "Finish TS Chapter 15 Lesson" },
            new Badge { Id = "badge_aspire_architect", Title = "Aspire Cloud Architect", Description = "Orchestrate distributed cloud-native apps with .NET Aspire and Redis.", Icon = "☁️", Category = "Cloud", XpReward = 250, Criteria = "Finish TS Chapter 16 Lesson" },
            new Badge { Id = "badge_clean_arch", Title = "Clean Architecture Pro", Description = "Architect enterprise solutions with Clean Architecture, CQRS & Domain Rules.", Icon = "🏛️", Category = "Architecture", XpReward = 250, Criteria = "Finish TS Chapter 18 Lesson" },
            new Badge { Id = "badge_interview_ready", Title = "Interview Ready", Description = "Master 60 top .NET technical interview questions and STAR techniques.", Icon = "💼", Category = "Career", XpReward = 300, Criteria = "Finish TS Chapter 19 Lesson" },
            new Badge { Id = "badge_quiz_ace", Title = "Quiz Ace", Description = "Score 100% on 3 different topic quizzes.", Icon = "🎯", Category = "Basics", XpReward = 75, Criteria = "Pass 3 quizzes" },
            new Badge { Id = "badge_puzzle_solver", Title = "Code Assembler", Description = "Solve 3 Drag-and-Drop code puzzle challenges.", Icon = "🧩", Category = "Basics", XpReward = 100, Criteria = "Solve 3 code puzzles" },
            new Badge { Id = "badge_streak_fire", Title = "Streak Flame", Description = "Maintain a 5-day continuous learning streak.", Icon = "🔥", Category = "General", XpReward = 120, Criteria = "5 consecutive active days" },
            new Badge { Id = "badge_century_club", Title = "500 XP Club", Description = "Earn more than 500 total knowledge XP points.", Icon = "🏅", Category = "General", XpReward = 150, Criteria = "Reach 500+ XP" },
            new Badge { Id = "badge_grandmaster", Title = ".NET 9 Fundamentals", Description = "Complete all 15 foundational chapters.", Icon = "🥇", Category = "Master", XpReward = 500, Criteria = "Complete chapters 1 to 15" },
            new Badge { Id = "badge_dotnet10_master", Title = ".NET 10 Master Champion", Description = "Complete all 34 master curriculum chapters.", Icon = "👑", Category = "Master", XpReward = 2000, Criteria = "Complete all 34 chapters" }
        };
    }
}
