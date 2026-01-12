using Microsoft.EntityFrameworkCore;
using TaskManagement.Common.Entities;
using TaskManagement.Data.Entities;

namespace TaskManagement.Data
{
    /// <summary>
    /// CatalogDbContext
    /// </summary>
    /// <seealso cref="Microsoft.EntityFrameworkCore.DbContext" />
    public class TaskDbContext : DbContext, IDbContext
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="TaskDbContext"/> class.
        /// </summary>
        /// <param name="options">The options.</param>
        public TaskDbContext(DbContextOptions<TaskDbContext> options) : base(options)
        {
        }

        /// <summary>
        /// Get or sets the devices data model
        /// </summary>
        /// <value>
        /// The tenant.
        /// </value>
        public DbSet<UserEntity> Users { get; set; }

        /// <summary>
        /// Get or sets the devices data model
        /// </summary>
        /// <value>
        /// The tenant.
        /// </value>
        public DbSet<TaskEntity> Tasks { get; set; }
    }
}
