# Muse Video 2.0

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
      summary: Muse Video 2.0
      deprecated: false
      description: >-
        ## Overview

        Muse Video 2.0 generates an MP4 video at 720p **with sound**. One
        endpoint covers four usages, decided by which inputs you send:   
         
        | Usage | What to send |

        |---|---|  

        | Text to video | `prompt` only, no reference media |

        | Image to video | `reference_images` + refer to the image in `prompt`
        as `@Image1` (e.g. "use @Image1 as the first frame") |

        | Multimodal reference | Any mix of `reference_images` (≤20),
        `reference_videos` (≤5), `reference_audios` (≤5); refer to them as
        `@ImageN` / `@VideoN` / `@AudioN` |

        | Continue a shot | `previous_video` + a `prompt` that only describes
        what happens next |


        - `@ImageN` / `@VideoN` / `@AudioN` are numbered from 1 in array order
        and are case-sensitive; they must match the arrays you send.

        - When continuing, call the previous shot "the previous video" in the
        prompt — do not refer to `previous_video` as `@Video`. The result is a
        new clip, not the two clips joined.

        - All media must be publicly downloadable http(s) URLs. Data URLs,
        base64 and URLs that require login are not accepted.

        - Generation usually takes 1–3 minutes.


        ### Output size by ratio

        | ratio | Output |

        |---|---|

        | 16:9 / 9:16 | 1280×720 / 720×1280 |

        | 1:1 | 720×720 |

        | 4:3 / 3:4 | 960×720 / 720×960 |

        | 21:9 | 1344×576 (about 7:3) |

        | auto | Not fixed — read width and height from the result |


        The actual duration and size are reported in the task result and may
        differ from `duration` / `ratio` in the request.


        ### Fields not to send

        `images`, `aspect_ratio` and `watermark` do not exist for this model;
        sending them returns 422.


        ## Query Task Status

        After submitting the task, you can check the progress of the task and
        obtain the generated results through the unified query endpoint: 

        <Card title="Get Task Details" icon="lucide-search"
        href="/market/common/get-task-detail">
         Learn how to check the task status and obtain the generated results 
        </Card> 


        ::: tip[]

        In the production environment, it is recommended to use the
        "callBackUrl" parameter to receive the automatic notification upon
        completion of the generation, rather than polling the status endpoint. 

        :::


        Related resources

        <CardGroup cols={2}>
          <Card title="Market Overview" icon="lucide-store" href="/market/quickstart"> View all available models </Card>
          <Card title="General API" icon="lucide-cog" href="/common-api/get-account-credits"> View account credits and usage </Card>
        </CardGroup>
      operationId: muse-video-2-0
      tags:
        - docs/en/Market/Video Models/Muse
      parameters: []
      requestBody:
        content:
          application/json:
            schema:
              type: object
              additionalProperties: false
              required:
                - model
                - input
              properties:
                model:
                  type: string
                  enum:
                    - muse/video-2-0
                  default: muse/video-2-0
                  description: >-
                    The model name used for generation. This endpoint must use
                    `muse/video-2-0`.
                callBackUrl:
                  type: string
                  format: uri
                  description: >-
                    Callback URL for task completion notifications. Optional
                    parameter. If provided, the system will send a POST request
                    to this URL when the task completes, whether it succeeds or
                    fails. If omitted, no callback notification will be sent.
                  examples:
                    - https://your-domain.com/api/callback
                input:
                  type: object
                  additionalProperties: false
                  description: Input parameters for the generation task.
                  properties:
                    prompt:
                      type: string
                      description: >-
                        Text prompt describing the video. 1–32000 characters,
                        cannot be blank.


                        Refer to reference media with `@Image1` / `@Video1` /
                        `@Audio1` (numbered from 1 in array order,
                        case-sensitive), e.g. "The person from @Image1 walks
                        with the camera movement of @Video1, speaking with the
                        voice from @Audio1." When continuing with
                        `previous_video`, call it "the previous video" instead
                        of `@Video`, and only describe what happens next.
                      minLength: 1
                      maxLength: 32000
                      examples:
                        - >-
                          Night, a roadside diner. A trucker slams his plate
                          down: "I said no onions."
                    reference_images:
                      type: array
                      items:
                        type: string
                        format: uri
                      description: >-
                        Reference images, up to 20. Public http(s) URLs; each
                        item may be a string or `{"image_url": "..."}`. Refer to
                        them in `prompt` as `@Image1`, `@Image2` … in array
                        order. Use one image plus a prompt such as "use @Image1
                        as the first frame" for image-to-video. Omit for
                        text-to-video.
                      maxItems: 20
                      examples:
                        - - https://cdn.example.com/person.jpg
                    reference_videos:
                      type: array
                      items:
                        type: string
                        format: uri
                      description: >-
                        Reference videos (MP4 / MOV), up to 5. Public http(s)
                        URLs; each item may be a string or `{"video_url":
                        "..."}`. Refer to them in `prompt` as `@Video1`,
                        `@Video2` … — for example to borrow camera movement or
                        motion. The input videos in one request must total 30
                        seconds or less.
                      maxItems: 5
                      examples:
                        - - https://cdn.example.com/camera.mp4
                    reference_audios:
                      type: array
                      items:
                        type: string
                        format: uri
                      description: >-
                        Reference audio (WAV / MP3 / OGG / FLAC / M4A), up to 5.
                        Public http(s) URLs; each item may be a string or
                        `{"audio_url": "..."}`. Refer to them in `prompt` as
                        `@Audio1`, `@Audio2` … — for example to use a voice or
                        music.
                      maxItems: 5
                      examples:
                        - - https://cdn.example.com/voice.wav
                    previous_video:
                      type: string
                      format: uri
                      description: >-
                        The previous shot to continue from, as a public http(s)
                        URL (a string or `{"video_url": "..."}`). The prompt
                        should only describe what happens next. The result is a
                        new clip, not the previous clip with the new one
                        appended. Can be combined with reference media.
                      examples:
                        - https://cdn.example.com/shot1.mp4
                    ratio:
                      type: string
                      enum:
                        - '16:9'
                        - '9:16'
                        - '1:1'
                        - '4:3'
                        - '3:4'
                        - '21:9'
                        - auto
                      description: >-
                        Aspect ratio of the output video: `21:9`, `16:9`, `4:3`,
                        `1:1`, `3:4`, `9:16` or `auto`. When omitted, defaults
                        to `16:9`. Only with `auto` does the model pick a ratio
                        from the prompt; the size is then not fixed. See the
                        size table above; read the final width and height from
                        the task result. Other values return 422.
                      default: '16:9'
                      examples:
                        - '16:9'
                    resolution:
                      type: string
                      enum:
                        - 720p
                      description: >-
                        Output resolution. Only `720p` is supported; omitting it
                        also gives 720p. Other values return 422.
                      default: 720p
                      examples:
                        - 720p
                    duration:
                      type: integer
                      description: >-
                        Video length in seconds: an integer from 4 to 30, or
                        `-1` to let the model decide the length. When omitted
                        the model generates about 10 seconds. Other values
                        return 422. The actual length is reported in the task
                        result and may differ from the request.
                      default: 10
                      examples:
                        - 10
                    nsfw_checker:
                      type: boolean
                      description: >-
                        Defaults to false. When false, no additional content
                        filtering is applied and results are returned directly
                        by the model.
                  required:
                    - prompt
                  x-apidog-orders:
                    - prompt
                    - reference_images
                    - reference_videos
                    - reference_audios
                    - previous_video
                    - ratio
                    - resolution
                    - duration
                    - nsfw_checker
              x-apidog-orders:
                - model
                - callBackUrl
                - input
            example:
              model: muse/video-2-0
              callBackUrl: https://your-domain.com/api/callback
              input:
                prompt: >-
                  Night, a roadside diner. A trucker slams his plate down: "I
                  said no onions."
                ratio: '16:9'
                duration: 10
                resolution: 720p
      responses:
        '200':
          description: Request Successful
          content:
            application/json:
              schema:
                type: object
                required:
                  - data
                properties:
                  code:
                    type: integer
                    description: >-
                      Response status code


                      - **200**: Success - Request has been processed
                      successfully

                      - **401**: Unauthorized - Authentication credentials are
                      missing or invalid

                      - **402**: Insufficient Credits - Account does not have
                      enough credits to perform the operation

                      - **404**: Not Found - The requested resource or endpoint
                      does not exist

                      - **422**: Validation Error - The request parameters
                      failed validation checks

                      - **429**: Rate Limited - Request limit has been exceeded
                      for this resource

                      - **433**: Request Limit - Sub-key Usage Exceeds Limit

                      - **455**: Service Unavailable - System is currently
                      undergoing maintenance

                      - **500**: Server Error - An unexpected error occurred
                      while processing the request

                      - **501**: Generation Failed - Content generation task
                      failed

                      - **505**: Feature Disabled - The requested feature is
                      currently disabled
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
                    description: Response message, error description when failed
                    example: success
                  data:
                    type: object
                    required:
                      - taskId
                    properties:
                      taskId:
                        type: string
                        description: >-
                          Task ID, can be used with Get Task Details endpoint to
                          query task status
                title: response not with recordId
              example:
                code: 200
                msg: success
                data:
                  taskId: task_muse_1765432100000
          headers: {}
          x-apidog-name: 成功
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
      x-apidog-folder: docs/en/Market/Video Models/Muse
      x-apidog-status: released
      x-run-in-apidog: https://app.apidog.com/web/project/1184766/apis/api-48713827-run
components:
  schemas: {}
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
