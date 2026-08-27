using DotnetLearnPortal.Api.Models;
using DotnetLearnPortal.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace DotnetLearnPortal.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class LeaderboardController : ControllerBase
{
    private readonly IUserService _userService;

    public LeaderboardController(IUserService userService)
    {
        _userService = userService;
    }

    [HttpGet]
    public ActionResult<List<LeaderboardEntry>> GetLeaderboard()
    {
        return Ok(_userService.GetLeaderboard());
    }
}
