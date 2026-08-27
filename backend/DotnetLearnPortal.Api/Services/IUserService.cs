using DotnetLearnPortal.Api.Models;

namespace DotnetLearnPortal.Api.Services;

public interface IUserService
{
    UserProfile GetUserProfile(string userId);
    UserProfile UpdateProgress(ProgressUpdateRequest request);
    UserProfile ToggleBookmark(BookmarkToggleRequest request);
    List<Badge> GetAllBadges();
    List<LeaderboardEntry> GetLeaderboard();
    List<StudentPersona> GetAvailablePersonas();
    UserProfile SwitchPersona(string personaId);
}
