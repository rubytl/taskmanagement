using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Configuration;
using System;
using System.Threading.Tasks;
using TaskManagement.Common.Helpers;
using TaskManagement.Common.Models;
using TaskManagement.Manager.Interfaces;

namespace TaskManagement.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private IJwtFactory jwtFactory;
        private IUserManager userManager;
        private IConfiguration configuration;

        public AuthController(IJwtFactory jwtFactory, IUserManager userManager, IConfiguration configuration)
        {
            this.jwtFactory = jwtFactory;
            this.userManager = userManager;
            this.configuration = configuration;
        }

        /// <summary>
        /// Performs a basic login and returns a jwt.
        /// </summary>
        [HttpPost("Login")]
        public async Task<ActionResult<LoginResponse>> Login([FromBody] UserModel model)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return ValidationProblem(ModelState);
                }

                if (string.IsNullOrWhiteSpace(model.UserName) || string.IsNullOrWhiteSpace(model.Password))
                {
                    return BadRequest("Username and password are required.");
                }

                var user = await userManager.GetUser(model.UserName);
                if (user == null)
                {
                    return BadRequest("Username not found.");
                }

                var encryptionKey = this.configuration["EncryptionKey"] ?? "test";
                if (!AccountHelper.VerifyPassword(model.Password, user.PasswordSalt, user.PasswordHash, encryptionKey))
                {
                    return BadRequest("Invalid username/password.");
                }

                return Ok(await jwtFactory.GenerateJwtToken(new LoginResponse() { UserName = model.UserName }));
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }
    }
}
