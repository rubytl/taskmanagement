using Newtonsoft.Json;
using System;
using System.Net;
using System.Net.Http;
using System.Threading.Tasks;

namespace TaskManagement.Common.Helpers
{
    public static class HttpResponseMessageExtensions
    {
        public static async Task<TResponse> ProcessResponseMessage<TResponse>(this HttpResponseMessage httpResponseMessage)
        {
            switch (httpResponseMessage.StatusCode)
            {
                case HttpStatusCode.OK:
                case HttpStatusCode.Created:
                case HttpStatusCode.Accepted:
                case HttpStatusCode.NoContent:
                case HttpStatusCode.Found:
                case HttpStatusCode.NotModified:
                    if (typeof(TResponse) == typeof(byte[]))
                    {
                        return (TResponse)(object)(await httpResponseMessage.ProcessSuccessByteResponse());
                    }
                    else if (typeof(TResponse) == typeof(string))
                    {
                        return (TResponse)(object)(await httpResponseMessage.ProcessSuccessStringResponse());
                    }
                    else
                    {
                        return await httpResponseMessage.ProcessSuccessResponse<TResponse>();
                    }

                default:
                    return await httpResponseMessage.ProcessUnexpectedResponse<TResponse>();
            };
        }

        public static async Task ProcessResponseMessage(this HttpResponseMessage httpResponseMessage)
        {
            switch (httpResponseMessage.StatusCode)
            {
                case HttpStatusCode.OK:
                case HttpStatusCode.Created:
                case HttpStatusCode.Accepted:
                case HttpStatusCode.NoContent:
                case HttpStatusCode.Found:
                case HttpStatusCode.NotModified:
                    break;

                default:
                    await httpResponseMessage.ProcessUnexpectedResponse();
                    break;
            };
        }

        private static async Task<TResponse> ProcessSuccessResponse<TResponse>(this HttpResponseMessage httpResponseMessage)
        {
            var response = await httpResponseMessage.Content.ReadAsStringAsync();
            return JsonConvert.DeserializeObject<TResponse>(response);
        }

        private static Task<string> ProcessSuccessStringResponse(this HttpResponseMessage httpResponseMessage)
        {
            return httpResponseMessage.Content.ReadAsStringAsync();
        }

        private static Task<byte[]> ProcessSuccessByteResponse(this HttpResponseMessage httpResponseMessage)
        {
            return httpResponseMessage.Content.ReadAsByteArrayAsync();
        }

        private static async Task<TResponse> ProcessUnexpectedResponse<TResponse>(this HttpResponseMessage httpResponseMessage)
        {
            string content = null;
            if (httpResponseMessage.Content != null)
            {
                try
                {
                    content = await httpResponseMessage.Content.ReadAsStringAsync();
                }
                catch (Exception ex)
                {
                    content = $"Can't read response content: {ex}";
                }
            }

            throw new UnexpectedException(httpResponseMessage.StatusCode, content);
        }

        private static async Task ProcessUnexpectedResponse(this HttpResponseMessage httpResponseMessage)
        {
            string content = null;
            if (httpResponseMessage.Content != null)
            {
                try
                {
                    content = await httpResponseMessage.Content.ReadAsStringAsync();
                }
                catch (Exception ex)
                {
                    content = $"Can't read response content: {ex}";
                }
            }

            throw new UnexpectedException(httpResponseMessage.StatusCode, content);
        }
    }
}
