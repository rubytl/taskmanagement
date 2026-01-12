using System.Collections.Generic;
using System.Security.Claims;

namespace TaskManagement.Common.Models
{
    /// <summary>
    /// LoginResponse
    /// </summary>
    public class LoginResponse
    {
        /// <summary>
        /// Gets or sets the name of the database.
        /// </summary>
        /// <value>
        /// The name of the database.
        /// </value>
        public string UserName { get; set; }

        /// <summary>
        /// Gets or sets the role.
        /// </summary>
        /// <value>
        /// The role.
        /// </value>
        public IEnumerable<Claim> Claims { get; set; }
    }
}
