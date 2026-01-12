using TaskManagement.Common.Entities;

namespace TaskManagement.Data
{
    /// <summary>
    /// Entity Framework context service
    /// (Switches the db context according to tenant id field)
    /// </summary>
    /// <seealso cref="TaskManagement.Common.Entities.IContextFactory" />
    /// <seealso cref="IContextFactory" />
    public class TaskContextFactory : IContextFactory
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="TaskContextFactory" /> class.
        /// </summary>
        /// <param name="context">The context.</param>
        public TaskContextFactory(TaskDbContext context)
        {
            this.DbContext = context;
        }

        /// <inheritdoc />
        public IDbContext DbContext { get; set; }
    }
}
