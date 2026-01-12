using System;
using System.Collections.Generic;
using System.Text;

namespace TaskManagement.Common.Entities
{
    /// <summary>
    /// Contains functions to manipulate EF transactions
    /// </summary>
    public interface IUnitOfWork : IDisposable
    {
        IDbContext DbContext { get; set; }

        IGenericRepository<TEntity> GetRepository<TEntity, TRepository>() where TEntity : class where TRepository : class;

        /// <summary>
        /// Gets the repository.
        /// </summary>
        /// <typeparam name="TEntity">The type of the entity.</typeparam>
        /// <returns>Repository</returns>
        IGenericRepository<TEntity> GetRepository<TEntity>() where TEntity : class;
    }
}
