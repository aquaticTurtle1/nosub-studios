# HappyWan - Video Prime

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
      summary: HappyWan - Video Prime
      deprecated: false
      description: >-
        ## Create Task

        Generate video with HappyWan Video Prime. This endpoint uses
        `model=happywan/video-prime`. One endpoint covers text-to-video,
        first-frame and first-and-last-frame video, multi-reference video
        (images, videos and audio), video editing and video extension. It also
        supports 4K output and, at 4K, HDR (high dynamic range) output.


        <Card title="Get Task Details" icon="lucide-search"
        href="/market/common/get-task-detail">
          After submission, use the unified query endpoint to check task progress and retrieve results
        </Card>


        ::: tip[]

        For production use, we recommend providing the `callBackUrl` parameter
        so your service can receive completion notifications instead of polling
        for task status.

        :::


        ## Input Modes


        | Mode | What to send |

        |---|---|

        | Text to video | `prompt` |

        | First frame / last frame | `first_frame_url`, `last_frame_url`, or
        both |

        | Reference | Any of `reference_image_urls`, `reference_video_urls`,
        `reference_audio_urls`; refer to them in the prompt as Image1, Video1,
        Audio1 … |

        | Edit a video | `reference_task_type: "edit"` + `reference_video_urls`
        |

        | Extend a video | `reference_task_type: "extend"` +
        `reference_video_urls` |


        - Provide a `prompt` or at least one image, video or audio input.

        - `first_frame_url` / `last_frame_url` cannot be used together with any
        of `reference_image_urls`, `reference_video_urls`,
        `reference_audio_urls`.

        - `edit` and `extend` require `reference_video_urls` and only support
        `aspect_ratio: "adaptive"`; `edit` only supports `duration: -1`.


        ## 4K and HDR


        - Set `resolution` to `4K` for 4K output. 4K videos use 10-bit color
        depth with H.265/HEVC encoding.

        - Set `dynamic_range` to `hdr` for HDR output. `hdr` is only available
        when `resolution` is `4K`; the default is `sdr`.

        - With `resolution: "4K"`, `aspect_ratio` also accepts `UHD` (16:9) and
        `DCI` (17:9); `16:9` and `UHD` produce the same 16:9 video. First-frame
        / last-frame video (`first_frame_url` / `last_frame_url`) does not
        support `UHD` or `DCI`.

        - With `resolution: "4K"`, `output_format` must be `mp4`.


        | `aspect_ratio` | 4K size (width × height) |

        |---|---|

        | `UHD` / `16:9` | 3840 × 2160 |

        | `DCI` (17:9) | 4096 × 2160 |

        | `4:3` | 3336 × 2502 |

        | `1:1` | 2880 × 2880 |

        | `3:4` | 2502 × 3336 |

        | `9:16` | 2160 × 3840 |

        | `21:9` | 4410 × 1890 |


        With `aspect_ratio: "adaptive"` (and for `edit` / `extend`), the ratio
        is set from the input media rather than from this table.


        :::tip

        Billing is per second: the output video duration is billed, and when
        `reference_video_urls` is provided, the total duration of the input
        videos is also billed (at a separate input-video rate). Both rates are
        set by the output `resolution` and `dynamic_range`. With `duration: -1`,
        the length chosen by the model is billed. Failed tasks are not charged.
        For current prices, see [kie.ai/pricing](https://kie.ai/pricing).

        :::


        Result video links are valid for 14 days. Please download and save the
        files you need within that period.


        ## Related Resources


        <CardGroup cols={2}>
          <Card title="Model Marketplace" icon="lucide-store" href="/market/quickstart">
            Explore all available models and capabilities
          </Card>
          <Card title="Common API" icon="lucide-cog" href="/common-api/get-account-credits">
            Check account credits and usage
          </Card>
        </CardGroup>
      operationId: happywan-video-prime
      tags:
        - docs/en/Market/Video Models/HappyWan
      parameters: []
      requestBody:
        content:
          application/json:
            schema:
              type: object
              properties:
                model:
                  type: string
                  description: >-
                    The name of the model used to generate videos. This field is
                    required.


                    - This endpoint must be `happywan/video-prime`
                  enum:
                    - happywan/video-prime
                  examples:
                    - happywan/video-prime
                  x-apidog-enum:
                    - value: happywan/video-prime
                      name: ''
                      description: ''
                callBackUrl:
                  type: string
                  format: uri
                  description: >-
                    Callback URL for task completion notifications. This
                    parameter is optional. If provided, the system sends a POST
                    request to this URL when the task is completed, regardless
                    of whether it succeeds or fails. If not provided, no
                    callback notification is sent.
                input:
                  type: object
                  description: Parameters for HappyWan Video Prime generation.
                  properties:
                    prompt:
                      type: string
                      maxLength: 20000
                      description: >-
                        Text prompt describing the video, up to 20,000
                        characters. Refer to reference media in array order as
                        Image1, Image2 …, Video1, Video2 … and Audio1, Audio2 ….
                        Optional when at least one image, video or audio input
                        is provided.
                      examples:
                        - >-
                          A red vintage tram climbs a steep street in Lisbon at
                          golden hour, passengers waving from the windows, the
                          bell ringing as it passes the camera. Cinematic,
                          smooth tracking shot.
                    first_frame_url:
                      type: string
                      format: uri
                      description: >-
                        URL of the first-frame image (JPG / PNG / BMP / WEBP /
                        HEIC / HEIF / TIFF / GIF; up to 30 MB, each side
                        240–8000 px, aspect ratio up to 8:1; for a GIF only the
                        first frame is used), used as the first frame of the
                        video. Cannot be used together with
                        `reference_image_urls`, `reference_video_urls` or
                        `reference_audio_urls`.
                    last_frame_url:
                      type: string
                      format: uri
                      description: >-
                        URL of the last-frame image (JPG / PNG / BMP / WEBP /
                        HEIC / HEIF / TIFF / GIF; up to 30 MB, each side
                        240–8000 px, aspect ratio up to 8:1; for a GIF only the
                        first frame is used), used as the last frame of the
                        video. You can send only the first frame, only the last
                        frame, or both. Cannot be used together with
                        `reference_image_urls`, `reference_video_urls` or
                        `reference_audio_urls`.
                    reference_image_urls:
                      type: array
                      maxItems: 50
                      items:
                        type: string
                        format: uri
                      description: >-
                        Up to 50 reference image URLs (JPG / PNG / BMP / WEBP /
                        HEIC / HEIF / TIFF / GIF; up to 30 MB, each side
                        240–8000 px, aspect ratio up to 8:1 each), referred to
                        in the prompt as Image1, Image2 … in array order. Cannot
                        be used together with `first_frame_url` /
                        `last_frame_url`.
                    reference_video_urls:
                      type: array
                      maxItems: 10
                      items:
                        type: string
                        format: uri
                      description: >-
                        Up to 10 reference video URLs (MP4 / MOV; each 2–45
                        seconds, up to 100 MB), referred to in the prompt as
                        Video1, Video2 … in array order. The total duration of
                        the reference videos must not exceed 45 seconds, and the
                        total input video duration plus the output duration must
                        not exceed 90 seconds. Required when
                        `reference_task_type` is `edit` or `extend`. The
                        duration of the input videos is also billed. Cannot be
                        used together with `first_frame_url` / `last_frame_url`.
                    reference_audio_urls:
                      type: array
                      maxItems: 10
                      items:
                        type: string
                        format: uri
                      description: >-
                        Up to 10 reference audio URLs (MP3 / WAV; each 2–45
                        seconds, up to 15 MB), referred to in the prompt as
                        Audio1, Audio2 … in array order. The total duration of
                        the reference audio must not exceed 45 seconds. Cannot
                        be used together with `first_frame_url` /
                        `last_frame_url`.
                    reference_task_type:
                      type: string
                      enum:
                        - auto
                        - reference
                        - edit
                        - extend
                      default: auto
                      description: >-
                        How the input media are used: `auto` (default, decided
                        by the model), `reference` (use the inputs as
                        references), `edit` (edit the input video) or `extend`
                        (continue the input video). `edit` and `extend` require
                        `reference_video_urls` and only support `aspect_ratio:
                        adaptive`; `edit` only supports `duration: -1`.
                      x-apidog-enum:
                        - value: auto
                          name: ''
                          description: ''
                        - value: reference
                          name: ''
                          description: ''
                        - value: edit
                          name: ''
                          description: ''
                        - value: extend
                          name: ''
                          description: ''
                    resolution:
                      type: string
                      enum:
                        - 480P
                        - 720P
                        - 1080P
                        - 4K
                      default: 1080P
                      description: >-
                        Output resolution. Default: **1080P**. `4K` outputs
                        10-bit H.265/HEVC video; with `4K`, `output_format` must
                        be `mp4`. The price depends on the resolution.
                      x-apidog-enum:
                        - value: 480P
                          name: ''
                          description: ''
                        - value: 720P
                          name: ''
                          description: ''
                        - value: 1080P
                          name: ''
                          description: ''
                        - value: 4K
                          name: ''
                          description: ''
                    dynamic_range:
                      type: string
                      enum:
                        - sdr
                        - hdr
                      default: sdr
                      description: >-
                        Dynamic range of the output video: `sdr` (default,
                        standard dynamic range) or `hdr` (high dynamic range).
                        `hdr` is only available when `resolution` is `4K`. The
                        price depends on the dynamic range.
                      x-apidog-enum:
                        - value: sdr
                          name: ''
                          description: ''
                        - value: hdr
                          name: ''
                          description: ''
                    aspect_ratio:
                      type: string
                      enum:
                        - adaptive
                        - '21:9'
                        - '16:9'
                        - '4:3'
                        - '1:1'
                        - '3:4'
                        - '9:16'
                        - UHD
                        - DCI
                      default: adaptive
                      description: >-
                        Aspect ratio of the output video. `adaptive` (default)
                        picks the ratio from the input media and prompt. `edit`
                        and `extend` only support `adaptive`. `UHD` (16:9, 3840
                        × 2160) and `DCI` (17:9, 4096 × 2160) are only available
                        when `resolution` is `4K`, and not for first-frame /
                        last-frame video; at 4K, `16:9` and `UHD` produce the
                        same video.
                      x-apidog-enum:
                        - value: adaptive
                          name: ''
                          description: ''
                        - value: '21:9'
                          name: ''
                          description: ''
                        - value: '16:9'
                          name: ''
                          description: ''
                        - value: '4:3'
                          name: ''
                          description: ''
                        - value: '1:1'
                          name: ''
                          description: ''
                        - value: '3:4'
                          name: ''
                          description: ''
                        - value: '9:16'
                          name: ''
                          description: ''
                        - value: UHD
                          name: ''
                          description: ''
                        - value: DCI
                          name: ''
                          description: ''
                    duration:
                      type: integer
                      minimum: -1
                      maximum: 45
                      default: -1
                      description: >-
                        Length of the output video in seconds: `-1` (default,
                        the model picks a suitable length) or a whole number
                        from 2 to 45. With `reference_video_urls`, the total
                        input video duration plus the output duration must not
                        exceed 90 seconds. When `reference_task_type` is `edit`,
                        only `-1` is supported.
                      examples:
                        - -1
                    audio:
                      type: boolean
                      default: true
                      description: >-
                        Whether the output video has sound. Default: true. Set
                        to false for a video without an audio track.
                    output_format:
                      type: string
                      enum:
                        - mp4
                        - mov
                      default: mp4
                      description: >-
                        Format of the output video: `mp4` (default) or `mov`.
                        When `resolution` is `4K`, only `mp4` is supported.
                      x-apidog-enum:
                        - value: mp4
                          name: ''
                          description: ''
                        - value: mov
                          name: ''
                          description: ''
                    return_last_frame:
                      type: boolean
                      default: false
                      description: >-
                        Whether to also return the last frame of the output
                        video as an image. Default: false. When true, the result
                        also includes `lastFrameUrl`, the URL of the last frame
                        of the output video as a JPEG image.
                    nsfw_checker:
                      type: boolean
                      default: false
                      description: >-
                        Defaults to false. When false, no additional content
                        filtering is applied and results are returned directly
                        by the model.
                  x-apidog-orders:
                    - prompt
                    - first_frame_url
                    - last_frame_url
                    - reference_image_urls
                    - reference_video_urls
                    - reference_audio_urls
                    - reference_task_type
                    - resolution
                    - dynamic_range
                    - aspect_ratio
                    - duration
                    - audio
                    - output_format
                    - return_last_frame
                    - nsfw_checker
                  x-apidog-ignore-properties: []
              x-apidog-refs: {}
              x-apidog-orders:
                - model
                - callBackUrl
                - input
              required:
                - model
                - input
              x-apidog-ignore-properties: []
            examples:
              '1':
                value:
                  model: happywan/video-prime
                  callBackUrl: https://your-domain.com/api/callback
                  input:
                    prompt: >-
                      A red vintage tram climbs a steep street in Lisbon at
                      golden hour, passengers waving from the windows, the bell
                      ringing as it passes the camera. Cinematic, smooth
                      tracking shot.
                    resolution: 1080P
                    aspect_ratio: '16:9'
                    duration: 10
                    audio: true
                summary: Text to Video
              '2':
                value:
                  model: happywan/video-prime
                  callBackUrl: https://your-domain.com/api/callback
                  input:
                    prompt: >-
                      A slow aerial push-in over snow-capped peaks at sunrise,
                      golden light spilling across the ridges and glittering on
                      a frozen lake below. Cinematic, high contrast.
                    resolution: 4K
                    dynamic_range: hdr
                    aspect_ratio: UHD
                    duration: 5
                    audio: true
                    output_format: mp4
                summary: 4K HDR Text to Video
              '3':
                value:
                  model: happywan/video-prime
                  callBackUrl: https://your-domain.com/api/callback
                  input:
                    prompt: >-
                      The girl slowly turns toward the camera and smiles as the
                      light shifts from cool to warm.
                    first_frame_url: https://example.com/first-frame.png
                    last_frame_url: https://example.com/last-frame.png
                    resolution: 720P
                    aspect_ratio: adaptive
                    duration: 5
                    audio: true
                summary: First and last frames to Video
              '4':
                value:
                  model: happywan/video-prime
                  callBackUrl: https://your-domain.com/api/callback
                  input:
                    prompt: >-
                      The woman in Image1 walks into the cafe in Image2 and
                      sings along to Audio1, the camera slowly circling her.
                    reference_image_urls:
                      - https://example.com/person.png
                      - https://example.com/cafe.png
                    reference_audio_urls:
                      - https://example.com/song.mp3
                    reference_task_type: reference
                    resolution: 1080P
                    aspect_ratio: '9:16'
                    duration: 8
                    audio: true
                summary: Reference images and audio
              '5':
                value:
                  model: happywan/video-prime
                  callBackUrl: https://your-domain.com/api/callback
                  input:
                    prompt: >-
                      Change the season in Video1 to winter: snow on the ground
                      and falling snowflakes, keep the people and camera
                      movement the same.
                    reference_video_urls:
                      - https://example.com/input-video.mp4
                    reference_task_type: edit
                    resolution: 720P
                    aspect_ratio: adaptive
                    duration: -1
                    audio: true
                summary: Edit a video
              '6':
                value:
                  model: happywan/video-prime
                  callBackUrl: https://your-domain.com/api/callback
                  input:
                    prompt: >-
                      Continue Video1: the drone keeps flying over the coastline
                      and rises to reveal the whole bay at sunset.
                    reference_video_urls:
                      - https://example.com/input-video.mp4
                    reference_task_type: extend
                    resolution: 1080P
                    aspect_ratio: adaptive
                    duration: 10
                    audio: true
                summary: Extend a video
      responses:
        '200':
          description: Request successful.
          content:
            application/json:
              schema:
                allOf:
                  - type: object
                    properties:
                      code:
                        type: integer
                        description: >-
                          Status code of the request. The HTTP status is 200
                          even when the request fails, so always check this
                          field: 200 means success; any other value means the
                          request failed and msg describes the reason. Common
                          values: 401 invalid or missing API key; 402
                          insufficient credits; 429 rate limit exceeded; 422 or
                          500 the request could not be processed (read msg and
                          check your parameters before retrying).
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
                              The task ID can be used with the "Get Task
                              Details" endpoint to query the task status.
                            examples:
                              - dc1928bfcbc77cb6c85f3359a9c718b3
                        x-apidog-orders:
                          - taskId
                        x-apidog-ignore-properties: []
                    x-apidog-orders:
                      - 01M0SP96BSH6RB7VWTFJPG6FHH
                    required:
                      - data
                    x-apidog-refs:
                      01M0SP96BSH6RB7VWTFJPG6FHH:
                        $ref: '#/components/schemas/response%20not%20with%20recordId'
                    x-apidog-ignore-properties:
                      - code
                      - msg
                      - data
              example:
                code: 200
                msg: success
                data:
                  taskId: 281e5b0f39b8ea7a3f2e9b3c1d4a6f8e
          headers: {}
          x-apidog-name: ''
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
      callbacks:
        videoTaskCompleted:
          '{request.body#/callBackUrl}':
            post:
              description: >-
                The system sends this callback when the `happywan/video-prime`
                task succeeds or fails.
              requestBody:
                required: true
                content:
                  application/json:
                    schema:
                      type: object
                      required:
                        - code
                        - msg
                        - data
                      properties:
                        code:
                          type: integer
                          description: >-
                            Callback status code. 200 means success; any other
                            value means failure (for example 501).
                        msg:
                          type: string
                          description: Unified callback message.
                          enum:
                            - Playground task completed successfully.
                            - Playground task failed.
                        data:
                          type: object
                          required:
                            - taskId
                            - model
                            - state
                            - param
                          properties:
                            taskId:
                              type: string
                              description: Unique identifier of the task.
                            model:
                              type: string
                              description: The model used for the task.
                              enum:
                                - happywan/video-prime
                            state:
                              type: string
                              description: Final status of the task.
                              enum:
                                - success
                                - fail
                            param:
                              type: string
                              description: >-
                                A JSON string containing the parameters
                                submitted for the task.
                            resultJson:
                              type: string
                              nullable: true
                              description: >-
                                When the task succeeds, a JSON string containing
                                resultUrls. Present only when state is success.
                            failCode:
                              type: string
                              nullable: true
                              description: >-
                                Failure code, a numeric string such as "400" or
                                "500". Present only when state is fail.
                            failMsg:
                              type: string
                              nullable: true
                              description: Failure reason. Present only when state is fail.
                            costTime:
                              type: integer
                              format: int64
                              description: >-
                                Processing time in seconds. Present on both
                                success and failure callbacks.
                            completeTime:
                              type: integer
                              format: int64
                              description: Task completion timestamp.
                            createTime:
                              type: integer
                              format: int64
                              description: Task creation timestamp.
                            updateTime:
                              type: integer
                              format: int64
                              description: >-
                                Use completeTime as the completion time;
                                updateTime may equal createTime.
                            creditsConsumed:
                              type: number
                              description: >-
                                Credits consumed by the task; 0 for failed
                                tasks.
                    examples:
                      success:
                        summary: Task completed successfully
                        value:
                          code: 200
                          msg: Playground task completed successfully.
                          data:
                            taskId: 281e5b0f39b8ea7a3f2e9b3c1d4a6f8e
                            model: happywan/video-prime
                            state: success
                            param: >-
                              {"input":"{\"prompt\":\"A red vintage tram climbs
                              a steep street in Lisbon at golden hour,
                              passengers waving from the windows, the bell
                              ringing as it passes the camera. Cinematic, smooth
                              tracking
                              shot.\",\"resolution\":\"1080P\",\"aspect_ratio\":\"16:9\",\"duration\":10,\"audio\":true,\"nsfw_checker\":false}","callBackUrl":"https://your-domain.com/api/callback","model":"happywan/video-prime"}
                            resultJson: >-
                              {"resultUrls":
                              ["https://tempfile.aiquickdraw.com/example/happywan-video.mp4"]}
                            costTime: 89
                            completeTime: 1787567409000
                            createTime: 1787567320000
                            updateTime: 1787567409000
                            creditsConsumed: 100
                      failure:
                        summary: Task failed
                        value:
                          code: 501
                          msg: Playground task failed.
                          data:
                            taskId: 281e5b0f39b8ea7a3f2e9b3c1d4a6f8e
                            model: happywan/video-prime
                            state: fail
                            param: >-
                              {"input":"{\"prompt\":\"A red vintage tram climbs
                              a steep street in Lisbon at golden hour,
                              passengers waving from the windows, the bell
                              ringing as it passes the camera. Cinematic, smooth
                              tracking
                              shot.\",\"resolution\":\"1080P\",\"aspect_ratio\":\"16:9\",\"duration\":10,\"audio\":true,\"nsfw_checker\":false}","callBackUrl":"https://your-domain.com/api/callback","model":"happywan/video-prime"}
                            failCode: '400'
                            failMsg: <error detail>
                            costTime: 89
                            creditsConsumed: 0
              responses:
                '200':
                  description: The callback was received successfully.
                  content:
                    application/json:
                      schema:
                        type: object
                        properties:
                          code:
                            type: integer
                            example: 200
                          msg:
                            type: string
                            example: success
                      example:
                        code: 200
                        msg: success
      x-apidog-folder: docs/en/Market/Video Models/HappyWan
      x-apidog-status: released
      x-run-in-apidog: https://app.apidog.com/web/project/1184766/apis/api-48144708-run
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
