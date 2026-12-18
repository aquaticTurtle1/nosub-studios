# Kling 4.5 Preview Image To Video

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
      summary: Kling 4.5 Preview Image To Video
      deprecated: false
      description: >
        Generate a video from a start frame, optionally with an end frame, with
        Kling 4.5 Preview: 3 to 45 seconds per video, in 480p or 1080p. The
        start frame is required; an end frame alone is not supported. Audio is
        generated together with the video; there is no switch to turn it off.
        Try Kling 4.5 Preview in the online playground and see pricing on the
        [Kling 4.5 API page](https://kie.ai/kling-4-5).


        ::: tip[]

        Billed per second of output video at the rate for the chosen
        `resolution`. When `duration` is omitted, you are billed for the actual
        length of the video: the length stated in the prompt, or 30 seconds if
        none is stated. Failed tasks are not charged. See
        [kie.ai/pricing](https://kie.ai/pricing) for current rates.

        :::


        ## Query Task Status


        After submitting a task, you can check the task progress and retrieve
        generation results via the unified query endpoint:


        <Card title="Get Task Details" icon="lucide-search"
        href="/market/common/get-task-detail">
          Learn how to query task status and obtain generation results
        </Card>


        ::: tip[]

        For production use, we recommend using the `callBackUrl` parameter to
        receive automatic notifications when generation completes, rather than
        polling the status endpoint.

        :::


        ## Related Resources


        <CardGroup cols={2}>
          <Card title="Market Overview" icon="lucide-store" href="/market/quickstart">
            Browse all available models
          </Card>
          <Card title="Common API" icon="lucide-cog" href="/common-api/get-account-credits">
            Check account credits and usage status
          </Card>
        </CardGroup>
      operationId: kling-4.5-preview-image-to-video
      tags:
        - docs/en/Market/Video Models/Kling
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
                    - kling-4.5-preview/image-to-video
                  default: kling-4.5-preview/image-to-video
                  description: >-
                    The name of the model used to generate the task. This field
                    is required.


                    - This endpoint requires the
                    `kling-4.5-preview/image-to-video` model
                  examples:
                    - kling-4.5-preview/image-to-video
                callBackUrl:
                  type: string
                  format: uri
                  description: >-
                    The URL to receive generation task completion updates.
                    Optional but recommended for production use.


                    - System will POST task status and results to this URL when
                    generation completes

                    - Callback includes generated content URLs and task
                    information

                    - Your callback endpoint should accept POST requests with
                    JSON payload containing results

                    - Alternatively, use the Get Task Details endpoint to poll
                    task status

                    - To ensure callback security, see [Webhook Verification
                    Guide](/common-api/webhook-verification) for signature
                    verification implementation
                  examples:
                    - https://your-domain.com/api/callback
                input:
                  type: object
                  additionalProperties: false
                  description: Input parameters for the generation task.
                  required:
                    - first_frame_url
                  properties:
                    prompt:
                      type: string
                      description: >-
                        Text prompt describing what happens in the video.
                        Optional. You can describe both what to include and what
                        to avoid.


                        Length limit: up to 52,000 characters if the prompt is
                        all English, up to 22,000 characters if it contains no
                        English. For mixed text, (English characters ÷ 52,000) +
                        (other characters ÷ 22,000) must be 1 or less.


                        If `duration` is not set, the model uses a length stated
                        in the prompt (for example, "a 5-second video" gives a
                        5-second video). Resolution is set only by `resolution`.
                      maxLength: 52000
                    first_frame_url:
                      type: string
                      format: uri
                      pattern: ^https?://
                      description: >-
                        URL of the start frame image. Required.


                        JPG, JPEG or PNG, up to 30 MB, width and height at least
                        300 px, aspect ratio between 2:5 and 5:2.
                    last_frame_url:
                      type: string
                      format: uri
                      pattern: ^https?://
                      description: >-
                        URL of the end frame image. Optional. It can only be
                        used together with `first_frame_url`; an end frame alone
                        is not supported. Same format limits as
                        `first_frame_url`.
                    resolution:
                      type: string
                      enum:
                        - 480p
                        - 1080p
                      default: 1080p
                      description: 'Output resolution: `480p` or `1080p`. Default: `1080p`.'
                    duration:
                      type: integer
                      minimum: 3
                      maximum: 45
                      multipleOf: 1
                      description: >-
                        Video length in seconds, a whole number from 3 to 45.
                        Optional, no default.


                        - When set, it takes priority over any length mentioned
                        in the prompt.

                        - When omitted, the model uses the length stated in the
                        prompt (for example, "a 5-second video" gives a 5-second
                        video), or 30 seconds if the prompt does not state one.


                        When omitted, you are billed for the actual length of
                        the video.
                  x-apidog-orders:
                    - prompt
                    - first_frame_url
                    - last_frame_url
                    - resolution
                    - duration
              x-apidog-orders:
                - model
                - callBackUrl
                - input
            example:
              model: kling-4.5-preview/image-to-video
              callBackUrl: https://your-domain.com/api/callback
              input:
                prompt: >-
                  This is a 10-second video. Shot 1 starts exactly on the input
                  image: the rider drops out of the wooden start gate and
                  launches down the steep, rooty forest trail, dust exploding
                  behind the rear wheel. Shot 2: fast low tracking shot racing
                  alongside the bike between the pines, dirt and pine needles
                  spraying past the lens, the rider pumping through a tight
                  berm. Shot 3: slow-motion side shot as the rider flies off a
                  huge dirt jump across a gap with the sunlit valley far below,
                  dust trailing in the golden light, then lands hard and skids
                  to a stop in a cloud of dust. Sound: wind roaring past, tires
                  ripping through dirt, the suspension clunking, a heavy landing
                  thud, the rider's sharp exhale, and a driving
                  drums-and-strings score, continuing to the very last frame.
                first_frame_url: >-
                  https://static.aiquickdraw.com/tools/example/1797395903109_uUGzBWRS.png
                resolution: 1080p
                duration: 10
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
                    x-apidog-orders:
                      - taskId
                x-apidog-orders:
                  - code
                  - msg
                  - data
              example:
                code: 200
                msg: success
                data:
                  taskId: 3b9e1d7c5a2f4e08b6d1c9a7e4f2b0d3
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
                The system POSTs this callback to `callBackUrl` when the
                `kling-4.5-preview/image-to-video` task succeeds or fails.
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
                            Unified callback code: `200` for success, `501` for
                            failure.
                          enum:
                            - 200
                            - 501
                        msg:
                          type: string
                          description: Unified callback message.
                          enum:
                            - Playground task completed successfully.
                            - Playground task failed.
                        data:
                          type: object
                          description: >-
                            Task result. On success, `resultJson` contains
                            `resultUrls`. On failure, `failCode` and `failMsg`
                            are present and `resultJson` is omitted.
                          required:
                            - taskId
                            - model
                            - state
                            - param
                          properties:
                            completeTime:
                              type: integer
                              format: int64
                              description: >-
                                Task completion timestamp in milliseconds. Use
                                this as the completion time.
                            costTime:
                              type: integer
                              format: int64
                              description: >-
                                Processing time in seconds. Present on both
                                success and failure callbacks.
                            createTime:
                              type: integer
                              format: int64
                              description: Task creation timestamp in milliseconds.
                            creditsConsumed:
                              type: number
                              description: >-
                                Credits consumed by the task. `0` for failed
                                tasks.
                            model:
                              type: string
                              description: The model used for the task.
                              enum:
                                - kling-4.5-preview/image-to-video
                            param:
                              type: string
                              description: >-
                                JSON string of the submitted task: `model`,
                                `callBackUrl`, and `input`. `input` matches this
                                endpoint's parameters (`prompt`,
                                `first_frame_url`, `last_frame_url`,
                                `resolution`, `duration`).
                            resultJson:
                              type: string
                              nullable: true
                              description: >-
                                JSON string of the generation result. Present
                                only when `state` is `success`. For this model
                                it contains `resultUrls`, an array of video
                                URLs.
                            state:
                              type: string
                              description: Terminal task state.
                              enum:
                                - success
                                - fail
                            taskId:
                              type: string
                              description: >-
                                The unique task identifier. Same as
                                `data.taskId` returned by Create Task.
                            updateTime:
                              type: integer
                              format: int64
                              description: >-
                                Task update timestamp in milliseconds. May equal
                                `createTime`; use `completeTime` as the
                                completion time.
                            failCode:
                              type: string
                              nullable: true
                              description: >-
                                Failure code, a numeric string such as `"400"`
                                or `"500"`. Present only when `state` is `fail`.
                            failMsg:
                              type: string
                              nullable: true
                              description: >-
                                Failure reason. Present only when `state` is
                                `fail`.
                    examples:
                      success:
                        summary: Task completed successfully
                        value:
                          code: 200
                          msg: Playground task completed successfully.
                          data:
                            completeTime: 1797390600000
                            costTime: 600
                            createTime: 1797390000000
                            creditsConsumed: 442
                            model: kling-4.5-preview/image-to-video
                            param: >-
                              {"input":"{\"prompt\":\"This is a 10-second video.
                              Shot 1 starts exactly on the input image: the
                              rider drops out of the wooden start gate and
                              launches down the steep, rooty forest trail, dust
                              exploding behind the rear wheel. Shot 2: fast low
                              tracking shot racing alongside the bike between
                              the pines, dirt and pine needles spraying past the
                              lens, the rider pumping through a tight berm. Shot
                              3: slow-motion side shot as the rider flies off a
                              huge dirt jump across a gap with the sunlit valley
                              far below, dust trailing in the golden light, then
                              lands hard and skids to a stop in a cloud of dust.
                              Sound: wind roaring past, tires ripping through
                              dirt, the suspension clunking, a heavy landing
                              thud, the rider's sharp exhale, and a driving
                              drums-and-strings score, continuing to the very
                              last
                              frame.\",\"first_frame_url\":\"https://static.aiquickdraw.com/tools/example/1797395903109_uUGzBWRS.png\",\"resolution\":\"1080p\",\"duration\":10}","callBackUrl":"https://your-domain.com/api/callback","model":"kling-4.5-preview/image-to-video"}
                            resultJson: >-
                              {"resultUrls":["https://tempfile.aiquickdraw.com/k/3b9e1d7c5a2f4e08b6d1c9a7e4f2b0d3_1_1797390600.mp4"]}
                            state: success
                            taskId: 3b9e1d7c5a2f4e08b6d1c9a7e4f2b0d3
                            updateTime: 1797390000000
                      failure:
                        summary: Task failed
                        value:
                          code: 501
                          msg: Playground task failed.
                          data:
                            completeTime: 1797390060000
                            costTime: 60
                            createTime: 1797390000000
                            creditsConsumed: 0
                            failCode: '500'
                            failMsg: Generation failed. Please try again later.
                            model: kling-4.5-preview/image-to-video
                            param: >-
                              {"input":"{\"prompt\":\"This is a 10-second video.
                              Shot 1 starts exactly on the input image: the
                              rider drops out of the wooden start gate and
                              launches down the steep, rooty forest trail, dust
                              exploding behind the rear wheel. Shot 2: fast low
                              tracking shot racing alongside the bike between
                              the pines, dirt and pine needles spraying past the
                              lens, the rider pumping through a tight berm. Shot
                              3: slow-motion side shot as the rider flies off a
                              huge dirt jump across a gap with the sunlit valley
                              far below, dust trailing in the golden light, then
                              lands hard and skids to a stop in a cloud of dust.
                              Sound: wind roaring past, tires ripping through
                              dirt, the suspension clunking, a heavy landing
                              thud, the rider's sharp exhale, and a driving
                              drums-and-strings score, continuing to the very
                              last
                              frame.\",\"first_frame_url\":\"https://static.aiquickdraw.com/tools/example/1797395903109_uUGzBWRS.png\",\"resolution\":\"1080p\",\"duration\":10}","callBackUrl":"https://your-domain.com/api/callback","model":"kling-4.5-preview/image-to-video"}
                            state: fail
                            taskId: 3b9e1d7c5a2f4e08b6d1c9a7e4f2b0d3
                            updateTime: 1797390000000
              responses:
                '200':
                  description: Callback received successfully.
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
      x-apidog-folder: docs/en/Market/Video Models/Kling
      x-apidog-status: released
      x-run-in-apidog: https://app.apidog.com/web/project/1184766/apis/api-48584096-run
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
