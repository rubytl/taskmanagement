using Microsoft.AspNetCore.Mvc;

namespace TaskManagement.API.Controllers
{
    [Route("api/[controller]")]
    public class CommonController : ControllerBase
    {
        [HttpGet]
        public string Get()
        {
            return "API is running";
        }
    }
}
