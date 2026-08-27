using DotnetLearnPortal.Api.Services;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllers()
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.PropertyNamingPolicy = System.Text.Json.JsonNamingPolicy.CamelCase;
        options.JsonSerializerOptions.PropertyNameCaseInsensitive = true;
    });

// Register custom services
builder.Services.AddSingleton<IRoslynCompilerService, RoslynCompilerService>();
builder.Services.AddSingleton<ICodeExecutionService, CodeExecutionService>();
builder.Services.AddSingleton<ICurriculumService, CurriculumService>();
builder.Services.AddSingleton<IUserService, UserService>();

// Configure CORS for React frontend (Vite default port 5173 and any localhost)
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend", policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

var app = builder.Build();

app.UseCors("AllowFrontend");

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

// Health check endpoint
app.MapGet("/", () => Results.Ok(new
{
    Name = "C# and .NET Interactive Learning Portal API",
    Version = "1.0.0",
    Status = "Healthy",
    Runtime = System.Runtime.InteropServices.RuntimeInformation.FrameworkDescription,
    Docs = "/api/curriculum/modules"
}));

app.Run();
