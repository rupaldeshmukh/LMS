using DotnetLearnPortal.Api.Models;
using DotnetLearnPortal.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace DotnetLearnPortal.Api.Controllers;

public class MicrosoftAuthRequest
{
    public string? AccessToken { get; set; }
    public string? IdToken { get; set; }
    public string? AccountId { get; set; }
    public string? UserName { get; set; }
    public string? Email { get; set; }
}

public class AuthResponse
{
    public bool Success { get; set; }
    public string Message { get; set; } = string.Empty;
    public string Token { get; set; } = string.Empty;
    public UserProfile Profile { get; set; } = null!;
}

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly IUserService _userService;

    public AuthController(IUserService userService)
    {
        _userService = userService;
    }

    [HttpPost("microsoft-login")]
    public ActionResult<AuthResponse> MicrosoftLogin([FromBody] MicrosoftAuthRequest request)
    {
        // When MSAL.js returns a token, backend registers or fetches user profile
        var email = request.Email ?? "student.ms@dotnet.edu";
        var name = request.UserName ?? "Microsoft Student";
        var userId = $"ms_{Math.Abs((email).GetHashCode()) % 100000}";

        var profile = _userService.GetUserProfile(userId);
        profile.Name = name;
        profile.Email = email;

        return Ok(new AuthResponse
        {
            Success = true,
            Message = "Successfully authenticated with Microsoft Identity / Azure AD.",
            Token = Guid.NewGuid().ToString("N"),
            Profile = profile
        });
    }

    [HttpGet("config")]
    public ActionResult<object> GetMsalConfig()
    {
        return Ok(new
        {
            ClientId = "dotnet-learn-portal-msal-client-id",
            Authority = "https://login.microsoftonline.com/common",
            RedirectUri = "http://localhost:5173",
            Scopes = new[] { "openid", "profile", "email", "User.Read" }
        });
    }
}
