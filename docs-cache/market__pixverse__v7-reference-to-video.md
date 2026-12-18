# PixVerse V7 Fusion / Reference-to-Video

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
      summary: PixVerse V7 Fusion / Reference-to-Video
      deprecated: false
      description: >-
        ## Create Task

        Generate a video from reference images, videos and audio with PixVerse
        V7. This endpoint uses `model=pixverse-v7/reference-to-video`. Use
        images to set how subjects and scenes look, videos to guide the camera
        movement and motion, and audio to set the rhythm. Try PixVerse V7 in the
        online playground and see pricing on the [PixVerse V7 API
        page](https://kie.ai/pixverse-v7).


        <Card title="Get Task Details" icon="lucide-search"
        href="/market/common/get-task-detail">
          After submission, use the unified query endpoint to check task progress and retrieve results
        </Card>


        ::: tip[]

        For production use, we recommend providing the `callBackUrl` parameter
        so your service can receive completion notifications instead of polling
        for task status.

        :::


        ## References


        | Type | Field | Per request | Each file |

        |---|---|---|---|

        | Image | `image_references[].image_url` | Up to 30 | JPG / JPEG / PNG /
        WEBP, up to 10 MB, each side up to 4,096 px |

        | Video | `video_references[].video_url` | Up to 5, 30 s in total | MP4
        / MOV, 3–30 s, up to 50 MB, each side up to 1,920 px |

        | Audio | `audio_references[].audio_url` | Up to 5, 30 s in total | MP3
        / M4A / WAV, 3–30 s, up to 15 MB |


        - Provide at least one image reference or one video reference. Audio
        references are optional.

        - Give each reference a `ref_name` and call it in the prompt as `@` +
        the name, followed by a space, for example `@hero walks through the
        market following the camera move of @move , stepping on the beat of
        @drums .` Names must be unique within the request.

        - `duration` is the length of the output video.


        :::tip

        Billing is per second at the selected `quality`: billed seconds = output
        duration + the total length of all reference videos (added together,
        then rounded up to a whole second once), up to 90 billed seconds per
        request. Without reference videos, only the output duration is billed.
        Reference images, reference audio and generated audio add no extra cost.
        Failed tasks are not charged. For current prices, see
        [kie.ai/pricing](https://kie.ai/pricing).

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
      operationId: pixverse-v7-fusion-reference-to-video
      tags:
        - docs/en/Market/Video Models/PixVerse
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
                    The name of the model used for the generation task. Required
                    field.
                  enum:
                    - pixverse-v7/reference-to-video
                  default: pixverse-v7/reference-to-video
                  x-apidog-enum:
                    - value: pixverse-v7/reference-to-video
                      name: ''
                      description: ''
                  examples:
                    - pixverse-v7/reference-to-video
                callBackUrl:
                  type: string
                  format: uri
                  description: >-
                    The callback URL to receive the completion notification of
                    the generation task. Optional configuration, recommended for
                    production environments.


                    - After the task generation is completed, the system will
                    push the task status and results to this URL via POST

                    - The callback content includes the URL of the generated
                    content and task-related information

                    - Your callback interface must support receiving POST
                    requests and JSON-formatted request bodies

                    - You can also actively poll the task status by calling the
                    task details interface
                  examples:
                    - https://your-domain.com/api/callback
                input:
                  type: object
                  description: Input parameters for the generation task
                  properties:
                    prompt:
                      type: string
                      minLength: 1
                      maxLength: 20000
                      description: >-
                        Describe how each reference should be used, calling
                        references by `@` + `ref_name` followed by a space. Up
                        to 20,000 characters.
                      examples:
                        - >-
                          @hero walks through the market following the camera
                          move of @move , stepping on the beat of @drums .
                    image_references:
                      type: array
                      maxItems: 30
                      description: >-
                        Reference images, up to 30. Each image: JPG, JPEG, PNG
                        or WEBP, up to 10 MB, each side up to 4,096 px. Provide
                        at least one image reference or one video reference.
                      items:
                        type: object
                        required:
                          - image_url
                        properties:
                          image_url:
                            type: string
                            format: uri
                            description: Reference image URL (http/https).
                            examples:
                              - https://example.com/hero.png
                          ref_name:
                            type: string
                            examples:
                              - hero
                            description: >-
                              Optional. Name used to call this reference in the
                              prompt as `@` + the name, followed by a space.
                              Names must be unique across all references in the
                              request. Letters and digits are recommended, for
                              example `Image1`, `Video1`, `Audio1`.
                        x-apidog-orders:
                          - image_url
                          - ref_name
                        x-apidog-ignore-properties: []
                      examples:
                        - - image_url: https://example.com/hero.png
                            ref_name: hero
                    video_references:
                      type: array
                      maxItems: 5
                      description: >-
                        Reference videos, up to 5. Each video: MP4 or MOV, 3–30
                        seconds, up to 50 MB, each side up to 1,920 px. All
                        reference videos together must not exceed 30 seconds.
                        Provide at least one image reference or one video
                        reference.
                      items:
                        type: object
                        required:
                          - video_url
                        properties:
                          video_url:
                            type: string
                            format: uri
                            description: Reference video URL (http/https).
                            examples:
                              - https://example.com/move.mp4
                          ref_name:
                            type: string
                            examples:
                              - move
                            description: >-
                              Optional. Name used to call this reference in the
                              prompt as `@` + the name, followed by a space.
                              Names must be unique across all references in the
                              request. Letters and digits are recommended, for
                              example `Image1`, `Video1`, `Audio1`.
                        x-apidog-orders:
                          - video_url
                          - ref_name
                        x-apidog-ignore-properties: []
                      examples:
                        - - video_url: https://example.com/move.mp4
                            ref_name: move
                    audio_references:
                      type: array
                      maxItems: 5
                      description: >-
                        Optional reference audio, up to 5 clips. Each clip: MP3,
                        M4A or WAV, 3–30 seconds, up to 15 MB. All reference
                        audio together must not exceed 30 seconds. Use together
                        with at least one image or video reference.
                      items:
                        type: object
                        required:
                          - audio_url
                        properties:
                          audio_url:
                            type: string
                            format: uri
                            description: Reference audio URL (http/https).
                            examples:
                              - https://example.com/drums.mp3
                          ref_name:
                            type: string
                            examples:
                              - drums
                            description: >-
                              Optional. Name used to call this reference in the
                              prompt as `@` + the name, followed by a space.
                              Names must be unique across all references in the
                              request. Letters and digits are recommended, for
                              example `Image1`, `Video1`, `Audio1`.
                        x-apidog-orders:
                          - audio_url
                          - ref_name
                        x-apidog-ignore-properties: []
                      examples:
                        - - audio_url: https://example.com/drums.mp3
                            ref_name: drums
                    aspect_ratio:
                      type: string
                      description: >-
                        Output aspect ratio. `auto` lets the model choose.
                        Default `16:9`.
                      enum:
                        - auto
                        - '16:9'
                        - '4:3'
                        - '3:2'
                        - '21:9'
                        - '1:1'
                        - '9:16'
                        - '3:4'
                        - '2:3'
                      default: '16:9'
                      x-apidog-enum:
                        - value: auto
                          name: ''
                          description: ''
                        - value: '16:9'
                          name: ''
                          description: ''
                        - value: '4:3'
                          name: ''
                          description: ''
                        - value: '3:2'
                          name: ''
                          description: ''
                        - value: '21:9'
                          name: ''
                          description: ''
                        - value: '1:1'
                          name: ''
                          description: ''
                        - value: '9:16'
                          name: ''
                          description: ''
                        - value: '3:4'
                          name: ''
                          description: ''
                        - value: '2:3'
                          name: ''
                          description: ''
                      examples:
                        - '16:9'
                    duration:
                      type: integer
                      minimum: 3
                      maximum: 60
                      default: 10
                      examples:
                        - 10
                      description: >-
                        Output video duration in seconds, any whole number from
                        3 to 60. Default `10`. Reference video length is not
                        included.
                    quality:
                      type: string
                      description: >-
                        Output resolution: `480p`, `720p`, `1080p` or `2k`.
                        Default `1080p`.
                      enum:
                        - 480p
                        - 720p
                        - 1080p
                        - 2k
                      default: 1080p
                      x-apidog-enum:
                        - value: 480p
                          name: ''
                          description: ''
                        - value: 720p
                          name: ''
                          description: ''
                        - value: 1080p
                          name: ''
                          description: ''
                        - value: 2k
                          name: ''
                          description: ''
                      examples:
                        - 1080p
                    generate_audio_switch:
                      type: boolean
                      default: true
                      examples:
                        - true
                      description: >-
                        Whether to generate audio together with the video.
                        Default `true`.
                  x-apidog-orders:
                    - prompt
                    - image_references
                    - video_references
                    - audio_references
                    - aspect_ratio
                    - duration
                    - quality
                    - generate_audio_switch
                  required:
                    - prompt
                  x-apidog-ignore-properties: []
              x-apidog-orders:
                - model
                - callBackUrl
                - input
              x-apidog-ignore-properties: []
            examples:
              '1':
                value:
                  model: pixverse-v7/reference-to-video
                  callBackUrl: https://your-domain.com/api/callback
                  input:
                    prompt: >-
                      @hero walks through the market following the camera move
                      of @move , stepping on the beat of @drums .
                    image_references:
                      - image_url: https://example.com/hero.png
                        ref_name: hero
                    video_references:
                      - video_url: https://example.com/move.mp4
                        ref_name: move
                    audio_references:
                      - audio_url: https://example.com/drums.mp3
                        ref_name: drums
                    aspect_ratio: '16:9'
                    duration: 10
                    quality: 1080p
                    generate_audio_switch: true
                summary: Image, video and audio references
              '2':
                value:
                  model: pixverse-v7/reference-to-video
                  callBackUrl: https://your-domain.com/api/callback
                  input:
                    prompt: >-
                      @Image1 and @Image2 meet in a rainy neon street and share
                      an umbrella, the camera circling slowly around them.
                    image_references:
                      - image_url: https://example.com/character-a.png
                        ref_name: Image1
                      - image_url: https://example.com/character-b.png
                        ref_name: Image2
                    aspect_ratio: '9:16'
                    duration: 10
                    quality: 1080p
                    generate_audio_switch: true
                summary: Image references only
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
                      - 01M0SP8HE11T9EDA7PP3KQW2ZV
                    required:
                      - data
                    x-apidog-refs:
                      01M0SP8HE11T9EDA7PP3KQW2ZV:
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
              - id: 83c34d66656e4a49bb94c
                schemeIds:
                  - BearerAuth
            required: true
            use:
              id: 83c34d66656e4a49bb94c
            scopes:
              83c34d66656e4a49bb94c:
                undefined: []
      callbacks:
        videoTaskCompleted:
          '{request.body#/callBackUrl}':
            post:
              description: >-
                The system sends this callback when the
                `pixverse-v7/reference-to-video` task succeeds or fails.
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
                                - pixverse-v7/reference-to-video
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
                            model: pixverse-v7/reference-to-video
                            state: success
                            param: >-
                              {"input":"{\"prompt\":\"@hero walks through the
                              market following the camera move of @move ,
                              stepping on the beat of @drums
                              .\",\"image_references\":[{\"image_url\":\"https://example.com/hero.png\",\"ref_name\":\"hero\"}],\"video_references\":[{\"video_url\":\"https://example.com/move.mp4\",\"ref_name\":\"move\"}],\"audio_references\":[{\"audio_url\":\"https://example.com/drums.mp3\",\"ref_name\":\"drums\"}],\"aspect_ratio\":\"16:9\",\"duration\":10,\"quality\":\"1080p\",\"generate_audio_switch\":true}","callBackUrl":"https://your-domain.com/api/callback","model":"pixverse-v7/reference-to-video"}
                            resultJson: >-
                              {"resultUrls":
                              ["https://tempfile.aiquickdraw.com/example/pixverse-v7-video.mp4"]}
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
                            model: pixverse-v7/reference-to-video
                            state: fail
                            param: >-
                              {"input":"{\"prompt\":\"@hero walks through the
                              market following the camera move of @move ,
                              stepping on the beat of @drums
                              .\",\"image_references\":[{\"image_url\":\"https://example.com/hero.png\",\"ref_name\":\"hero\"}],\"video_references\":[{\"video_url\":\"https://example.com/move.mp4\",\"ref_name\":\"move\"}],\"audio_references\":[{\"audio_url\":\"https://example.com/drums.mp3\",\"ref_name\":\"drums\"}],\"aspect_ratio\":\"16:9\",\"duration\":10,\"quality\":\"1080p\",\"generate_audio_switch\":true}","callBackUrl":"https://your-domain.com/api/callback","model":"pixverse-v7/reference-to-video"}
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
      x-apidog-folder: docs/en/Market/Video Models/PixVerse
      x-apidog-status: released
      x-run-in-apidog: https://app.apidog.com/web/project/1184766/apis/api-48522330-run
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
