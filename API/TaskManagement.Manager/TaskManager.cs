using Microsoft.Extensions.Logging;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using TaskManagement.Common.Entities;
using TaskManagement.Common.Models;
using TaskManagement.Data.Entities;
using TaskManagement.Manager.Interfaces;

namespace TaskManagement.Manager
{
    public class TaskManager : GenericManager, ITaskManager
    {
        private IGenericRepository<TaskEntity> taskRepo;

        public TaskManager(IUnitOfWork unitOfWork, ILogger<TaskManager> logger)
            : base(logger)
        {
            taskRepo = unitOfWork.GetRepository<TaskEntity>();
        }

        public async Task<TaskModel> Get(int id)
        {
            try
            {
                return (await taskRepo.GetSingleAsync(s => s.Id == id)).ToModel();
            }
            catch (Exception ex)
            {
                logger.LogError(ex, ex.Message);
                return null;
            }
        }

        public IEnumerable<TaskModel> GetAll()
        {
            try
            {
                return from s in taskRepo.GetAll()
                       orderby s.CreatedAt descending
                       select s.ToModel();
            }
            catch (Exception ex)
            {
                logger.LogError(ex, ex.Message);
                return null;
            }
        }

        public async Task<int> Save(TaskModel item)
        {
            try
            {
                if (item.Id == 0)
                {
                    // Create new task entity
                    var newTask = new TaskEntity()
                    {
                        Title = item.Title,
                        Description = item.Description,
                        Priority = item.Priority,
                        Status = item.Status,
                        CreatedAt = item.CreatedAt,
                    };

                    await taskRepo.AddAsync(newTask);
                    await taskRepo.CommitAsync();

                    return newTask.Id;
                }
                else
                {
                    var task = await taskRepo.GetSingleAsync(s => s.Id == item.Id);

                    task.Title = item.Title;
                    task.Description = item.Description;
                    task.Priority = item.Priority;
                    task.Status = item.Status;
                    task.CreatedAt = item.CreatedAt;
                    task.ModifiedAt = DateTime.UtcNow;
                    taskRepo.Update(task);

                    await taskRepo.CommitAsync();

                    // Return the updated task ID
                    return task.Id;
                }
            }
            catch (Exception ex)
            {
                logger.LogError(ex, ex.Message);
                return 0;
            }
        }

        public async Task<int> Delete(int id)
        {
            try
            {
                var task = await taskRepo.GetSingleAsync(s => s.Id == id);
                if (task == null)
                {
                    return 0;
                }

                taskRepo.DeleteWhere(s => s.Id == id);
                return await taskRepo.CommitAsync();
            }
            catch (Exception ex)
            {
                logger.LogError(ex, ex.Message);
                return 0;
            }
        }
    }
}
