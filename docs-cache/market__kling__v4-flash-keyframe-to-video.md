# Kling 4.0 Flash Keyframe To Video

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
      summary: Kling 4.0 Flash Keyframe To Video
      deprecated: false
      description: >
        Generate a video from a first-frame image with Kling 4.0 Flash, or run
        as plain text-to-video when no frame is provided. Mention the first
        frame in the prompt as `@first_frame`. Middle frames (`keyframes`) and a
        last frame are not supported. Try it online and see pricing on the
        [Kling 4.0 Flash API page](https://kie.ai/kling-4-0-flash).


        Output resolution is always `720p`. Duration is 3–20 seconds. When a
        first frame is provided, the output follows that image's aspect ratio;
        `aspect_ratio` is only used when no first frame is sent (default
        `16:9`).


        ## Query Task Status


        After submitting a task, you can check the task progress and retrieve
        generation results via the unified query endpoint:


        <Card title="Get Task Details" icon="lucide-search"
        href="/market/common/get-task-detail">
          Learn how to check the task status and obtain the generated results
        </Card>


        ::: tip[]

        In the production environment, it is recommended to use the
        `callBackUrl` parameter to receive the automatic notification upon
        completion of the generation, rather than polling the status endpoint.

        :::


        ## Related Resources


        <CardGroup cols={2}>
          <Card title="Market Overview" icon="lucide-store" href="/market/quickstart"> View all available models </Card>
          <Card title="General API" icon="lucide-cog" href="/common-api/get-account-credits"> View account credits and usage </Card>
        </CardGroup>
      operationId: kling-4.0-flash-keyframe-to-video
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
                  description: >-
                    The name of the model used to generate the task. This field
                    is required.


                    - This endpoint requires the
                    `kling-4.0/flash-keyframe-to-video` model
                  enum:
                    - kling-4.0/flash-keyframe-to-video
                  default: kling-4.0/flash-keyframe-to-video
                  examples:
                    - kling-4.0/flash-keyframe-to-video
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
                    - prompt
                  properties:
                    prompt:
                      type: string
                      description: >-
                        Video description. Required. Maximum 8000 characters.


                        When `first_frame_url` is provided, mention it as
                        `@first_frame`. Middle frames and a last frame are not
                        supported on Kling 4.0 Flash — sending `keyframes` or
                        `last_frame` is rejected.
                      minLength: 1
                      maxLength: 8000
                      examples:
                        - >-
                          Animate the supplied image as one continuous 10-second
                          shot. Keep the camera fixed to the opposite bench as
                          the gondola ascends. Preserve the skier’s face, the
                          goggles on her helmet, and the embroidered “KIE AI”
                          patch.

                          REFERENCES: @first_frame is the exact opening frame.
                    duration:
                      type: integer
                      minimum: 3
                      maximum: 20
                      default: 5
                      description: >-
                        Output video duration in seconds. Integer from 3 to 20.
                        Default: `5`.
                    resolution:
                      type: string
                      enum:
                        - 720p
                      default: 720p
                      description: >-
                        Output resolution. Kling 4.0 Flash only supports `720p`.
                        Default: `720p`.
                    aspect_ratio:
                      type: string
                      enum:
                        - '16:9'
                        - '9:16'
                        - '1:1'
                        - '21:9'
                        - '4:3'
                        - '3:4'
                      description: >-
                        Output aspect ratio. `16:9`, `9:16`, `1:1`, `21:9`,
                        `4:3`, or `3:4`. There is no `auto`. Only used when
                        `first_frame_url` is omitted (text-to-video); default
                        `16:9`. When a first frame is provided, the output
                        follows that image's aspect ratio.
                    first_frame_url:
                      type: string
                      format: uri
                      pattern: ^https?://
                      description: >-
                        Optional first-frame image URL. Mention it in the prompt
                        as `@first_frame`. If omitted, the request is plain
                        text-to-video. Middle frames (`keyframes`) and a last
                        frame (`last_frame`) are not supported.
                  x-apidog-orders:
                    - prompt
                    - first_frame_url
                    - duration
                    - resolution
                    - aspect_ratio
              x-apidog-orders:
                - model
                - callBackUrl
                - input
            example:
              model: kling-4.0/flash-keyframe-to-video
              callBackUrl: https://your-domain.com/api/callback
              input:
                prompt: >-
                  Animate the supplied image as one continuous 10-second shot.
                  Keep the camera fixed to the opposite bench as the gondola
                  ascends. Preserve the skier’s face, the goggles on her helmet,
                  and the embroidered “KIE AI” patch.

                  REFERENCES: @first_frame is the exact opening frame.
                first_frame_url: >-
                  https://static.aiquickdraw.com/tools/example/1793862976499_p1yBE2dY.png
                duration: 5
                resolution: 720p
                aspect_ratio: '16:9'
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
          headers: {}
          x-apidog-name: Request Successful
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
                `kling-4.0/flash-keyframe-to-video` task succeeds or fails.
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
                                - kling-4.0/flash-keyframe-to-video
                            param:
                              type: string
                              description: >-
                                JSON string of the submitted task: `model`,
                                `callBackUrl`, and `input`. `input` matches this
                                endpoint's parameters (`prompt`, `duration`,
                                `resolution`, `aspect_ratio`,
                                `first_frame_url`).
                            resultJson:
                              type: string
                              nullable: true
                              description: >-
                                JSON string of the generation result. Present
                                only when `state` is `success`. For this model
                                it contains `resultUrls`, an array of `.mp4`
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
                                `fail`. For this model this may be a frame-count
                                error (`duration 5s allows at most 6 frames
                                (first + keyframes + last), got 7`), a missing
                                `first_frame_url`, an undeclared `@first_frame`
                                / `@keyframe_N` / `@last_frame` mention, or an
                                upstream original message about image
                                fetch/moderation/size.
                          x-apidog-orders:
                            - completeTime
                            - costTime
                            - createTime
                            - creditsConsumed
                            - model
                            - param
                            - resultJson
                            - state
                            - taskId
                            - updateTime
                            - failCode
                            - failMsg
                      x-apidog-orders:
                        - code
                        - msg
                        - data
                    examples:
                      success:
                        summary: Task completed successfully
                        value:
                          code: 200
                          data:
                            completeTime: 1792670085074
                            costTime: 718
                            createTime: 1792669367000
                            creditsConsumed: 285
                            model: kling-4.0/flash-keyframe-to-video
                            param: >-
                              {"input":"{\"duration\":10,\"keyframe_urls\":[],\"prompt\":\"女孩出门\",\"resolution\":\"720p\"}","callBackUrl":"https://webhook.uutool.cn/bfa7de80-8dd8-4844-9e34-4032ddbbf3c1","model":"kling-4.0/flash-keyframe-to-video"}
                            resultJson: >-
                              {"resultUrls":["https://tempfile.aiquickdraw.com/k/ce115adfa78260a99009eebddac1d187_1_1792670083_1582.mp4"]}
                            state: success
                            taskId: ce115adfa78260a99009eebddac1d187
                            updateTime: 1792669367000
                          msg: Playground task completed successfully.
                      failure:
                        summary: Task failed
                        value:
                          code: 501
                          data:
                            completeTime: 1792670085074
                            costTime: 718
                            createTime: 1792669367000
                            creditsConsumed: 0
                            failCode: '400'
                            failMsg: >-
                              duration 5s allows at most 6 frames (first +
                              keyframes + last), got 7
                            model: kling-4.0/flash-keyframe-to-video
                            param: >-
                              {"input":"{\"duration\":5,\"first_frame_url\":\"https://example.com/first.png\",\"keyframe_urls\":[\"https://example.com/k1.png\",\"https://example.com/k2.png\",\"https://example.com/k3.png\",\"https://example.com/k4.png\",\"https://example.com/k5.png\"],\"last_frame_url\":\"https://example.com/last.png\",\"prompt\":\"女孩出门\",\"resolution\":\"720p\"}","callBackUrl":"https://webhook.uutool.cn/bfa7de80-8dd8-4844-9e34-4032ddbbf3c1","model":"kling-4.0/flash-keyframe-to-video"}
                            state: fail
                            taskId: ce115adfa78260a99009eebddac1d187
                            updateTime: 1792669367000
                          msg: Playground task failed.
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
      x-run-in-apidog: https://app.apidog.com/web/project/1184766/apis/api-46597630-run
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
