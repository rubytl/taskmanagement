using System.Collections.Generic;
using System.Threading.Tasks;
using TaskManagement.Common.Models;

namespace TaskManagement.Manager.Interfaces
{
    public interface ITaskManager
    {
        Task<TaskModel> Get(int id);
        IEnumerable<TaskModel> GetAll();
        Task<int> Save(TaskModel item);
        Task<int> Delete(int id);
    }
}
