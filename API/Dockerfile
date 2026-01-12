# Build stage
FROM mcr.microsoft.com/dotnet/core/sdk:2.1 AS build
WORKDIR /src

# Copy solution file
COPY TaskManagement.sln ./

# Copy project files
COPY TaskManagement.API/TaskManagement.API.csproj TaskManagement.API/
COPY TaskManagement.Common/TaskManagement.Common.csproj TaskManagement.Common/
COPY TaskManagement.Data/TaskManagement.Data.csproj TaskManagement.Data/
COPY TaskManagement.Manager/TaskManagement.Manager.csproj TaskManagement.Manager/

# Restore dependencies
RUN dotnet restore TaskManagement.sln

# Copy all source files
COPY TaskManagement.API/ TaskManagement.API/
COPY TaskManagement.Common/ TaskManagement.Common/
COPY TaskManagement.Data/ TaskManagement.Data/
COPY TaskManagement.Manager/ TaskManagement.Manager/

# Build the solution
WORKDIR /src/TaskManagement.API
RUN dotnet build -c Release -o /app/build

# Publish stage
FROM build AS publish
RUN dotnet publish -c Release -o /app/publish

# Runtime stage
FROM mcr.microsoft.com/dotnet/core/aspnet:2.1 AS final
WORKDIR /app

# Copy published files
COPY --from=publish /app/publish .

# Expose port
EXPOSE 5000

# Set environment variables
# Configure to listen on HTTP only
# Use 0.0.0.0 to listen on all interfaces (required for Docker)
ENV ASPNETCORE_URLS=http://0.0.0.0:5000
ENV ASPNETCORE_ENVIRONMENT=Production

# Entry point
ENTRYPOINT ["dotnet", "TaskManagement.API.dll"]
