namespace TaskManagement.Manager.Configuration
{
    using Microsoft.Extensions.DependencyInjection;
    using TaskManagement.Common.Entities;
    using TaskManagement.Data;
    using TaskManagement.Manager.Interfaces;

    /// <summary>
    /// ManagerConfiguration
    /// </summary>
    public static class ManagerConfiguration
    {
        #region Methods

        /// <summary>
        /// Configures the service.
        /// </summary>
        /// <param name="services">The services.</param>
        public static void ConfigureService(IServiceCollection services)
        {
            services.AddScoped(typeof(IGenericRepository<>), typeof(GenericRepository<>));
            services.AddScoped<IContextFactory, TaskContextFactory>();
            services.AddScoped<IUnitOfWork, UnitOfWork>();
            services.AddScoped<ITaskManager, TaskManager>();
            services.AddScoped<IUserManager, UserManager>();
        }

        #endregion Methods
    }
}