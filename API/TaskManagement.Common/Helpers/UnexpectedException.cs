using System;
using System.Net;

namespace TaskManagement.Common.Helpers
{
    public class UnexpectedException : Exception
    {
        public UnexpectedException(HttpStatusCode httpStatusCode, string content)
            : base($"Error while calling API that response {httpStatusCode} status. "
                   + $"See content for details. Content: {content}")
        {
        }
    }
}
