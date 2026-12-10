# LongCat Avatar 1.6

## OpenAPI Specification

```yaml
openapi: 3.0.1
info:
  title: ''
  description: ''
  version: 1.0.0
paths:
  /api/v1/jobs/createTask:
    post:
      summary: LongCat Avatar 1.6
      deprecated: false
      description: >-
        Turn one image and one audio clip into a talking or singing video with
        LongCat Avatar 1.6. The subject in the image speaks or sings along with
        the audio, and the audio is kept as the soundtrack. The model uses the
        parameter `model=longcat/avatar-1-6`. Try it online and see pricing on
        the [LongCat Avatar 1.6 API page](https://kie.ai/longcat-avatar-1-6).


        ## Input


        - `image_url` (required): one publicly downloadable image of a single
        speaking subject — a person, a cartoon or a 3D character. JPG, PNG or
        WEBP, up to 20 MB; width and height must each be at least 256 px.

        - `audio_url` (required): a publicly downloadable speech or singing
        clip, 1 to 180 seconds long and up to 50 MB (for example MP3, WAV, M4A,
        OGG or FLAC). The video is as long as the audio and keeps it as the
        soundtrack.

        - `prompt` (optional): up to 2,000 characters; English is recommended.
        Describe the speaker's expression, head and hand movement and the
        camera. If omitted, the subject talks naturally.

        - `resolution` (optional): `480p` or `720p` (lowercase), default `720p`.
        The output is 25 fps.

        - `seed` (optional): an integer from 0 to 2147483647. The same seed with
        the same inputs gives the same video; if omitted, a random seed is used.

        - `nsfw_checker` (optional): `true` or `false`. See Content review
        below.

        - The video follows the image's aspect ratio: the image is matched to
        the nearest supported output size and center-cropped. For example, a
        16:9 image gives 1312×704 at `720p` and 832×480 at `480p`.
        Width-to-height ratios between 0.4 and 2.5 work best; more extreme
        images are cropped more.

        - If the image shows no face, a video is still generated and a speaking
        person may appear in it. Silent audio gives a video with a calm, closed
        mouth. These tasks succeed and are charged normally.

        - When submitting many requests, limit how many are in progress at the
        same time, and retry tasks that fail because the service is busy.


        ::: tip[]

        Billing follows the actual video length, which equals your audio length
        (to 0.01 s); the rate depends on `resolution`. Failed tasks are not
        charged. See current rates on the [pricing
        page](https://kie.ai/pricing).

        :::


        ## Content review


        Every request's prompt and image are reviewed before generation, whether
        `nsfw_checker` is `true`, `false` or omitted. A request that is flagged
        fails with `failCode` 400 and is not charged.


        ## Result


        When the task succeeds, [Get Task
        Details](/market/common/get-task-detail) returns `resultJson` with the
        video URL in `resultUrls` (MP4). Result URLs are valid for 14 days;
        download and store the video if you need it longer.


        ```json

        {
          "code": 200,
          "msg": "success",
          "data": {
            "taskId": "af2de43601a7802a5adb86d0470105ec",
            "model": "longcat/avatar-1-6",
            "state": "success",
            "param": "{\"input\":\"{\\\"image_url\\\":\\\"https://static.aiquickdraw.com/tools/example/1796631642253_pp0GxvLx.jpg\\\",\\\"audio_url\\\":\\\"https://static.aiquickdraw.com/tools/example/1796631650110_4atCpS80.wav\\\"}\",\"model\":\"longcat/avatar-1-6\"}",
            "resultJson": "{\"resultUrls\":[\"https://static.aiquickdraw.com/tools/example/1796632264795_kzrlDcE0.mp4\"]}",
            "failCode": null,
            "failMsg": null,
            "costTime": 153,
            "completeTime": 1796631923450,
            "createTime": 1796631770329
          }
        }

        ```


        ## Errors


        Rejected at submission: Create Task returns `code` 422 with a message.
        No task is created and nothing is charged. Examples:


        | msg | When |

        |---|---|

        | audio_url must be between 1 and 180 seconds long | The audio is
        shorter than 1 second or longer than 180 seconds |

        | resolution is not within the range of allowed options | `resolution`
        is not `480p` or `720p` (lowercase) |


        Task failed: `state` is `fail`, and `failCode` / `failMsg` are returned
        by Get Task Details and in the callback. Failed tasks are not charged.


        | failCode | failMsg | When |

        |---|---|---|

        | 400 | The input or output was flagged as sensitive. Please try again
        with different inputs. | The prompt or the image was flagged by content
        review |

        | 400 | The image width and height must be at least 256 px. | The image
        is narrower or shorter than 256 px |

        | 500 | The service is busy. Please try again later. | Too many requests
        are in progress at the same time, or the service is busy. The task fails
        and is not charged; retry later. When submitting in bulk, limit
        concurrency or retry failed tasks |

        | 500 | Internal Error, Please try again later. | An internal error
        occurred; retry later |


        ## Query Task Status


        After submitting a task, use the unified query endpoint to check
        progress and retrieve results:


        <Card title="Get Task Details" icon="lucide-search"
        href="/market/common/get-task-detail">
          Learn how to query task status and retrieve generation results
        </Card>


        ::: tip[]

        For production use, we recommend using the `callBackUrl` parameter to
        receive automatic notifications when the task completes, rather than
        polling the status endpoint. If you poll instead, query Get Task Details
        about once per second.

        :::


        ## Related Resources


        <CardGroup cols={3}>
          <Card title="Market Overview" icon="lucide-store" href="/market/quickstart">
            Explore all available models
          </Card>
          <Card title="File Upload API" icon="lucide-cog" href="/file-upload-api/quickstart">
            Learn how to upload and manage files
          </Card>
          <Card title="Common API" icon="lucide-webhook" href="/common-api/get-account-credits">
            Check credits and account usage
          </Card>
        </CardGroup>
      operationId: longcat-avatar-1-6
      tags:
        - docs/en/Market/Video Models/LongCat
      parameters: []
      requestBody:
        content:
          application/json:
            schema:
              type: object
              required:
                - model
                - input
              properties:
                model:
                  type: string
                  description: >-
                    The name of the model used for the generation task. Used for
                    LongCat Avatar 1.6.
                  enum:
                    - longcat/avatar-1-6
                  default: longcat/avatar-1-6
                  x-apidog-enum:
                    - value: longcat/avatar-1-6
                      name: ''
                      description: ''
                callBackUrl:
                  type: string
                  description: The callback URL after the task is completed.
                  format: uri
                input:
                  type: object
                  required:
                    - image_url
                    - audio_url
                  properties:
                    image_url:
                      type: string
                      format: uri
                      description: >-
                        Public URL of one image of a single speaking subject
                        (person, cartoon or 3D character). JPG / PNG / WEBP, up
                        to 20 MB, width and height at least 256 px. The video
                        follows the image's aspect ratio (center-cropped to the
                        nearest supported size).
                      examples:
                        - >-
                          https://static.aiquickdraw.com/tools/example/1796631642253_pp0GxvLx.jpg
                    audio_url:
                      type: string
                      format: uri
                      description: >-
                        Public URL of the speech or singing audio, 1–180
                        seconds, up to 50 MB. The video is as long as the audio
                        and keeps it as the soundtrack.
                      examples:
                        - >-
                          https://static.aiquickdraw.com/tools/example/1796631650110_4atCpS80.wav
                    prompt:
                      type: string
                      maxLength: 2000
                      description: >-
                        Optional, up to 2,000 characters (English recommended).
                        Describe the speaker's expression, head and hand
                        movement and the camera. If omitted, the subject talks
                        naturally.
                      examples:
                        - >-
                          She speaks warmly to the camera with natural head
                          movement and a gentle smile. Static medium close-up.
                    resolution:
                      type: string
                      enum:
                        - 480p
                        - 720p
                      default: 720p
                      description: >-
                        Output resolution, lowercase: 480p or 720p. Billing
                        depends on resolution. Output is 25 fps.
                      examples:
                        - 720p
                      x-apidog-enum:
                        - value: 480p
                          name: ''
                          description: ''
                        - value: 720p
                          name: ''
                          description: ''
                    seed:
                      type: integer
                      minimum: 0
                      maximum: 2147483647
                      description: >-
                        Optional random seed (0–2147483647). The same seed with
                        the same inputs gives the same video. Random if omitted.
                    nsfw_checker:
                      type: boolean
                      description: >-
                        Optional. Every request's prompt and image are reviewed
                        before generation, whether this is true, false or
                        omitted; a flagged request fails and is not charged.
                  x-apidog-orders:
                    - image_url
                    - audio_url
                    - prompt
                    - resolution
                    - seed
                    - nsfw_checker
                  x-apidog-ignore-properties: []
              x-apidog-orders:
                - model
                - callBackUrl
                - input
              examples:
                - model: longcat/avatar-1-6
                  callBackUrl: https://your-domain.com/api/callback
                  input:
                    image_url: >-
                      https://static.aiquickdraw.com/tools/example/1796631642253_pp0GxvLx.jpg
                    audio_url: >-
                      https://static.aiquickdraw.com/tools/example/1796631650110_4atCpS80.wav
                    prompt: >-
                      She speaks warmly to the camera with natural head movement
                      and a gentle smile. Static medium close-up.
                    resolution: 720p
              x-apidog-ignore-properties: []
            examples: {}
      responses:
        '200':
          description: success
          content:
            application/json:
              schema:
                allOf:
                  - $ref: '#/components/schemas/response%20not%20with%20recordId'
              example:
                code: 200
                msg: success
                data:
                  taskId: af2de43601a7802a5adb86d0470105ec
          headers: {}
          x-apidog-name: ''
      security:
        - BearerAuth: []
          x-apidog:
            schemeGroups:
              - id: e5011825f4be4df6ad511
                schemeIds:
                  - BearerAuth
            required: true
            use:
              id: e5011825f4be4df6ad511
      x-apidog-folder: docs/en/Market/Video Models/LongCat
      x-apidog-status: released
      x-run-in-apidog: https://app.apidog.com/web/project/1184766/apis/api-48123017-run
components:
  schemas:
    response not with recordId:
      type: object
      required:
        - data
      properties:
        code:
          type: integer
          description: >-
            Status code of the request. The HTTP status is 200 even when the
            request fails, so always check this field: 200 means success; any
            other value means the request failed and msg describes the reason.
            Common values: 401 invalid or missing API key; 402 insufficient
            credits; 429 rate limit exceeded; 422 or 500 the request could not
            be processed (read msg and check your parameters before retrying).
          enum:
            - 200
            - 401
            - 402
            - 404
            - 422
            - 429
            - 433
            - 455
            - 500
            - 501
            - 505
        msg:
          type: string
          description: Response message, error description upon failure
          examples:
            - success
        data:
          type: object
          required:
            - taskId
          properties:
            taskId:
              type: string
              description: >-
                The task ID can be used with the "Get Task Details" endpoint to
                query the task status.
              examples:
                - dc1928bfcbc77cb6c85f3359a9c718b3
          x-apidog-orders:
            - taskId
          x-apidog-ignore-properties: []
      x-apidog-orders:
        - code
        - msg
        - data
      x-apidog-ignore-properties: []
      x-apidog-folder: ''
  securitySchemes:
    BearerAuth:
      type: bearer
      scheme: bearer
      bearerFormat: API Key
      description: >-
        All API requests require a Bearer Token. Add the header `Authorization:
        Bearer YOUR_API_KEY` to authenticate requests.
    BearerAuth1:
      type: bearer
      scheme: bearer
      bearerFormat: API Key
      description: >-
        所有 API 请求都需要 Bearer Token。请在请求头中添加 `Authorization: Bearer YOUR_API_KEY`
        进行身份验证。
servers:
  - url: https://api.kie.ai
    description: 正式环境
security:
  - BearerAuth: []
    x-apidog:
      schemeGroups:
        - id: kn8M4YUlc5i0A0179ezwx
          schemeIds:
            - BearerAuth
      required: true
      use:
        id: kn8M4YUlc5i0A0179ezwx
      scopes:
        kn8M4YUlc5i0A0179ezwx:
          BearerAuth: []

```
