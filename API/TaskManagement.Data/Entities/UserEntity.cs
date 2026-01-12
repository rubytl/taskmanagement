using System.ComponentModel.DataAnnotations;
using TaskManagement.Common.Models;

namespace TaskManagement.Data.Entities
{
    /// <summary>
    /// The tenant
    /// </summary>
    public class UserEntity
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

        /// <summary>
        /// Gets or sets the device title.
        /// </summary>
        /// <value>
        /// The device title.
        /// </value>
        [MaxLength(50)]
        [Required]
        public string UserName
        {
            get; set;
        }

        /// <summary>
        /// Gets or sets the name of the database.
        /// </summary>
        /// <value>
        /// The name of the database.
        /// </value>
        [MaxLength(500)]
        public string PasswordHash
        {
            get; set;
        }

        /// <summary>
        /// Gets or sets the name of the database.
        /// </summary>
        /// <value>
        /// The name of the database.
        /// </value>
        [MaxLength(300)]
        public string PasswordSalt
        {
            get; set;
        }

        #endregion Properties

        public UserModel ToModel()
        {
            return new UserModel
            {
                Id = Id,
                UserName = UserName
            };
        }
    }
}