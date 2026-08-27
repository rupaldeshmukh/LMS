using DotnetLearnPortal.Api.Models;
using DotnetLearnPortal.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace DotnetLearnPortal.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class UserController : ControllerBase
{
    private readonly IUserService _userService;

    public UserController(IUserService userService)
    {
        _userService = userService;
    }

    [HttpGet("profile")]
    public ActionResult<UserProfile> GetProfile([FromQuery] string? userId)
    {
        return Ok(_userService.GetUserProfile(userId ?? "user_alex"));
    }

    [HttpPost("progress")]
    public ActionResult<UserProfile> UpdateProgress([FromBody] ProgressUpdateRequest request)
    {
        var updated = _userService.UpdateProgress(request);
        return Ok(updated);
    }

    [HttpPost("bookmark")]
    public ActionResult<UserProfile> ToggleBookmark([FromBody] BookmarkToggleRequest request)
    {
        var updated = _userService.ToggleBookmark(request);
        return Ok(updated);
    }

    [HttpGet("badges")]
    public ActionResult<List<Badge>> GetBadges()
    {
        return Ok(_userService.GetAllBadges());
    }

    [HttpGet("personas")]
    public ActionResult<List<StudentPersona>> GetPersonas()
    {
        return Ok(_userService.GetAvailablePersonas());
    }

    [HttpPost("personas/switch/{personaId}")]
    public ActionResult<UserProfile> SwitchPersona(string personaId)
    {
        return Ok(_userService.SwitchPersona(personaId));
    }
}
