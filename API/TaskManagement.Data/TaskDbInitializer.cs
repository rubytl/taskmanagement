namespace TaskManagement.Data
{
    using Microsoft.AspNetCore.Builder;
    using Microsoft.EntityFrameworkCore;
    using Microsoft.Extensions.Configuration;
    using Microsoft.Extensions.DependencyInjection;
    using System.Linq;
    using TaskManagement.Common.Helpers;
    using TaskManagement.Data.Entities;

    /// <summary>
    /// CatalogDbInitializer
    /// </summary>
    public static class TaskDbInitializer
    {
        #region Methods

        /// <summary>
        /// Seeds the specified application.
        /// </summary>
        /// <param name="app">The application.</param>
        /// <param name="roleManager">The role manager.</param>
        /// <param name="userManager">The user manager.</param>
        public static void Seed(IApplicationBuilder app, IConfiguration configuration)
        {
            using (var serviceScope = app.ApplicationServices.CreateScope())
            {
                TaskDbContext context = serviceScope.ServiceProvider.GetService<TaskDbContext>();
                context.Database.Migrate();
                SeedConfigSetting(context, configuration);
                context.SaveChanges();
            }
        }

        /// <summary>
        /// Seeds the tenant.
        /// </summary>
        /// <param name="context">The context.</param>
        public static void SeedConfigSetting(TaskDbContext context, IConfiguration configuration)
        {
            if (!context.Users.Any(s => s.UserName == "test"))
            {
                var pw = AccountHelper.Encrypt("test", configuration["EncryptionKey"] ?? "test");
                context.Users.Add(new UserEntity
                {
                    UserName = "test",
                    PasswordHash = pw.Hash,
                    PasswordSalt = pw.Salt
                });
            }
        }

        #endregion Methods
    }
}