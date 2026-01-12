using Microsoft.Extensions.Logging;
using System.Threading.Tasks;
using TaskManagement.Common.Entities;
using TaskManagement.Data.Entities;
using TaskManagement.Manager.Interfaces;

namespace TaskManagement.Manager
{
    public class UserManager : GenericManager, IUserManager
    {
        private IGenericRepository<UserEntity> userRepo;

        public UserManager(IUnitOfWork unitOfWork, ILogger<UserManager> logger)
            : base(logger)
        {
            userRepo = unitOfWork.GetRepository<UserEntity>();
        }

        public async Task<UserEntity> GetUser(string name)
        {
            try
            {
                return await userRepo.GetSingleAsync(s => s.UserName == name);
            }
            catch (System.Exception ex)
            {
                logger.LogError(ex, "Error in GetUser");
                return null;
            }
        }
    }
}
