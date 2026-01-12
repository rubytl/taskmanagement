using System;
using System.ComponentModel.DataAnnotations;
using TaskManagement.Common.Enums;
using TaskManagement.Common.Models;

namespace TaskManagement.Data.Entities
{
    public class TaskEntity
    {
        #region Properties

        /// <summary>
        /// Gets or sets the device identifier.
        /// </summary>
        /// <value>
        /// The device identifier.
        /// </value>
        public int Id
        {
            get; set;
        }

        [Required]
        [MaxLength(200)]
        public string Title { get; set; } = string.Empty;

        [MaxLength(2000)]
        public string Description { get; set; }

        public int Priority { get; set; }

        [Required]
        public TaskStatus Status { get; set; } = TaskStatus.Open;

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime? ModifiedAt { get; set; }

        #endregion Properties

        public TaskModel ToModel()
        {
            return new TaskModel
            {
                Id = Id,
                Title = Title,
                Description = Description,
                Priority = Priority,
                Status = Status,
                CreatedAt = CreatedAt,
                ModifiedAt = ModifiedAt
            };
        }
    }
}
