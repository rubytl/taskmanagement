using Microsoft.Extensions.Logging;

namespace TaskManagement.Manager
{
    public class GenericManager
    {
        protected ILogger logger;

        public GenericManager(ILogger logger)
        {
            this.logger = logger;
        }
    }
}