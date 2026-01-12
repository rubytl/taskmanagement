using System.ComponentModel.DataAnnotations;

namespace TaskManagement.Common.Models
{
    public class UserModel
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
        [MaxLength(200)]
        public string Password
        {
            get; set;
        }

        #endregion Properties
    }
}
