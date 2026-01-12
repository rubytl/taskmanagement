using System.Threading.Tasks;
using TaskManagement.Data.Entities;

namespace TaskManagement.Manager.Interfaces
{
    public interface IUserManager
    {
        Task<UserEntity> GetUser(string name);
    }
}
