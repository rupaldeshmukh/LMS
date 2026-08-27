using DotnetLearnPortal.Api.Models;

namespace DotnetLearnPortal.Api.Services;

public interface ICodeExecutionService
{
    Task<ExecutionResult> ExecuteAsync(string sourceCode, CancellationToken cancellationToken = default);
}
