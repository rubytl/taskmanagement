using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;
using TaskManagement.Common.Models;
using TaskManagement.Manager.Interfaces;

namespace TaskManagement.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class TasksController : ControllerBase
    {
        /// <summary>
        /// The logger
        /// </summary>
        protected ITaskManager manager;

        /// <summary>
        /// Initializes a new instance of the <see cref="TasksController" /> class.
        /// </summary>
        /// <param name="options">The options.</param>
        /// <param name="httpContextAccessor">The HTTP context accessor.</param>
        /// <param name="loggerFactory">The logger factory.</param>
        public TasksController(ITaskManager manager)
        {
            this.manager = manager;
        }

        /// <summary>
        /// Returns all tasks.
        /// </summary>
        [HttpGet]
        public IActionResult Get()
        {
            return Ok(manager.GetAll());
        }

        /// <summary>
        /// Returns a single task by id.
        /// </summary>
        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetById(int id)
        {
            var task = await manager.Get(id);
            if (task is null)
            {
                return NotFound();
            }

            return Ok(task);
        }


        /// <summary>
        /// Creates a new task.
        /// </summary>
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] TaskModel model)
        {
            if (!ModelState.IsValid)
            {
                return ValidationProblem(ModelState);
            }
            int id = await manager.Save(model);
            model.Id = id;
            return CreatedAtAction(nameof(GetById), new { id }, model);
        }

        /// <summary>
        /// Creates a new task.
        /// </summary>
        [HttpPut("{id:int}")]
        public async Task<IActionResult> Update(int id, [FromBody] TaskModel model)
        {
            if (!ModelState.IsValid)
            {
                return ValidationProblem(ModelState);
            }
            var task = await manager.Get(id);
            if (task is null)
            {
                return NotFound();
            }

            await manager.Save(model);
            return Ok(model);
        }

        /// <summary>
        /// Deletes a task.
        /// </summary>
        [HttpDelete("{id:int}")]
        public async Task<IActionResult> Delete(int id)
        {
            var task = await manager.Get(id);
            if (task is null)
            {
                return NotFound();
            }

            await manager.Delete(id);

            return NoContent();
        }
    }
}
