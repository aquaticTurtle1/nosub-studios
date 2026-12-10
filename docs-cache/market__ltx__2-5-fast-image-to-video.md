# LTX 2.5 Fast Image-to-Video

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
      summary: LTX 2.5 Fast Image-to-Video
      deprecated: false
      description: >-
        Animate an image into a video with synchronized native audio. The image
        is used as the first frame and sets the aspect ratio of the output.


        **Pricing**: 10.8 / 15.6 / 22.8 credits ($0.054 / $0.078 / $0.114) per
        second of video at 720p / 1080p / 1440p. Frame rate does not change the
        price.


        **Resolution × frame rate × duration**: at 720p and 1080p with 24/25 fps
        the duration can be 6–20 s; at 1440p, or at 48/50 fps, the maximum is 10
        s.


        **When the service is busy**: the task fails and the credits are
        refunded. Please try again later.


        ## Query Task Status

        After submitting a task, you can check its progress and retrieve the
        result through the unified query endpoint:

        <Card title="Get Task Details" icon="magnifying-glass"
        href="/market/common/get-task-detail">
          Learn how to check task status and retrieve the generated result
        </Card>


        ::: tip[]

        In production, we recommend using the `callBackUrl` parameter to receive
        an automatic notification when generation is complete instead of polling
        the status endpoint.

        :::


        ## Related Resources

        <CardGroup cols={2}>
          <Card title="Market Overview" icon="store" href="/market/quickstart">
            Browse all available models
          </Card>
          <Card title="Common API" icon="gear" href="/common-api/get-account-credits">
            View account credits and usage
          </Card>
        </CardGroup>
      operationId: ltx-2-5-fast-image-to-video
      tags:
        - docs/en/Market/Video Models/LTX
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
                    LTX 2.5 Fast image-to-video.
                  enum:
                    - ltx/2-5-fast-image-to-video
                  default: ltx/2-5-fast-image-to-video
                  x-apidog-enum:
                    - value: ltx/2-5-fast-image-to-video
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
                    - prompt
                  properties:
                    image_url:
                      type: string
                      format: uri
                      description: >-
                        Public URL of the first-frame image (JPG / PNG / WEBP,
                        up to 10 MB). The output keeps the image's aspect ratio:
                        the short side equals the resolution, and ratios beyond
                        3:1 are capped at 3:1.
                      default: >-
                        https://static.aiquickdraw.com/tools/example/1795061456058_Q2aeF8S6.jpg
                      examples:
                        - >-
                          https://static.aiquickdraw.com/tools/example/1795061456058_Q2aeF8S6.jpg
                    prompt:
                      type: string
                      description: >-
                        Text prompt, 1–5000 characters, any language. Describe
                        the scene, action, camera and sound. Text inside quotes
                        is spoken as dialogue in its original language. Write
                        "Shot 1 / Shot 2 …" for multiple shots.
                      minLength: 1
                      maxLength: 5000
                      examples:
                        - >-
                          The steam whistle shrieks and a thick plume of white
                          steam bursts from the chimney. The red driving wheels
                          begin to turn and the train slowly pulls away from the
                          platform, heading down the track toward the misty
                          mountains as clouds of steam roll across the wet
                          stones and drift through the morning light. Sound: a
                          loud, piercing steam whistle, rhythmic chugging that
                          gradually speeds up, hissing steam and the metallic
                          clank of wheels on the rails. Static camera, cinematic
                          realism.
                    resolution:
                      type: string
                      enum:
                        - 720p
                        - 1080p
                        - 1440p
                      description: >-
                        Output resolution (short side). Billing depends on
                        resolution.
                      default: 1080p
                      examples:
                        - 1080p
                      x-apidog-enum:
                        - value: 720p
                          name: ''
                          description: ''
                        - value: 1080p
                          name: ''
                          description: ''
                        - value: 1440p
                          name: ''
                          description: ''
                    fps:
                      type: integer
                      enum:
                        - 24
                        - 25
                        - 48
                        - 50
                      default: 24
                      description: >-
                        Frame rate. Does not change the price. 48 and 50 fps
                        allow up to 10 seconds.
                      examples:
                        - 24
                      x-apidog-enum:
                        - value: 24
                          name: ''
                          description: ''
                        - value: 25
                          name: ''
                          description: ''
                        - value: 48
                          name: ''
                          description: ''
                        - value: 50
                          name: ''
                          description: ''
                    duration:
                      type: integer
                      enum:
                        - 6
                        - 8
                        - 10
                        - 12
                        - 14
                        - 16
                        - 18
                        - 20
                      default: 10
                      description: >-
                        Video length in seconds: 6, 8, 10, 12, 14, 16, 18 or 20
                        at 720p / 1080p with 24 / 25 fps; only 6, 8 or 10 at
                        1440p or at 48 / 50 fps.
                      examples:
                        - 10
                      x-apidog-enum:
                        - value: 6
                          name: ''
                          description: ''
                        - value: 8
                          name: ''
                          description: ''
                        - value: 10
                          name: ''
                          description: ''
                        - value: 12
                          name: ''
                          description: ''
                        - value: 14
                          name: ''
                          description: ''
                        - value: 16
                          name: ''
                          description: ''
                        - value: 18
                          name: ''
                          description: ''
                        - value: 20
                          name: ''
                          description: ''
                    seed:
                      type: integer
                      minimum: 0
                      maximum: 2147483647
                      description: Optional random seed (0–2147483647). Random if omitted.
                  x-apidog-orders:
                    - image_url
                    - prompt
                    - resolution
                    - fps
                    - duration
                    - seed
                  x-apidog-ignore-properties: []
              x-apidog-orders:
                - model
                - callBackUrl
                - input
              examples:
                - model: ltx/2-5-fast-image-to-video
                  callBackUrl: https://example.com/callback
                  input:
                    image_url: >-
                      https://static.aiquickdraw.com/tools/example/1795061456058_Q2aeF8S6.jpg
                    prompt: >-
                      The steam whistle shrieks and a thick plume of white steam
                      bursts from the chimney. The red driving wheels begin to
                      turn and the train slowly pulls away from the platform,
                      heading down the track toward the misty mountains as
                      clouds of steam roll across the wet stones and drift
                      through the morning light. Sound: a loud, piercing steam
                      whistle, rhythmic chugging that gradually speeds up,
                      hissing steam and the metallic clank of wheels on the
                      rails. Static camera, cinematic realism.
                    resolution: 1080p
                    fps: 24
                    duration: 10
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
      callbacks:
        videoTaskCompleted:
          '{request.body#/callBackUrl}':
            post:
              description: >-
                The system sends this callback when the
                `ltx/2-5-fast-image-to-video` task succeeds or fails.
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
                            Unified callback code: 200 for success, 501 for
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
                          required:
                            - taskId
                            - model
                            - state
                            - param
                          properties:
                            taskId:
                              type: string
                              description: The unique task identifier.
                            model:
                              type: string
                              description: The model used for the task.
                              enum:
                                - ltx/2-5-fast-image-to-video
                            state:
                              type: string
                              description: Terminal task state.
                              enum:
                                - success
                                - fail
                            param:
                              type: string
                              description: >-
                                JSON string containing the submitted task
                                parameters.
                            resultJson:
                              type: string
                              nullable: true
                              description: >-
                                JSON string containing resultUrls,
                                firstFrameUrl, lastFrameUrl, or resultObject
                                when successful. Present only when state is
                                success.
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
                            taskId: task_example_video_webhook_001
                            model: ltx/2-5-fast-image-to-video
                            state: success
                            param: >-
                              {"input":"{\"image_url\":\"https://static.aiquickdraw.com/tools/example/1795061456058_Q2aeF8S6.jpg\",\"prompt\":\"The
                              steam whistle shrieks and a thick plume of white
                              steam bursts from the chimney. The red driving
                              wheels begin to turn and the train slowly pulls
                              away from the platform, heading down the track
                              toward the misty mountains as clouds of steam roll
                              across the wet stones and drift through the
                              morning light. Sound: a loud, piercing steam
                              whistle, rhythmic chugging that gradually speeds
                              up, hissing steam and the metallic clank of wheels
                              on the rails. Static camera, cinematic
                              realism.\",\"resolution\":\"1080p\",\"fps\":24,\"duration\":10}","callBackUrl":"https://example.com/callback","model":"ltx/2-5-fast-image-to-video"}
                            resultJson: >-
                              {"resultUrls":["https://example.com/generated-video.mp4"]}
                            costTime: 12
                            completeTime: 1234567890
                            createTime: 1234560000
                            updateTime: 1234567890
                            creditsConsumed: 1.23
                      failure:
                        summary: Task failed
                        value:
                          code: 501
                          msg: Playground task failed.
                          data:
                            taskId: task_example_video_webhook_001
                            model: ltx/2-5-fast-image-to-video
                            state: fail
                            param: >-
                              {"input":"{\"image_url\":\"https://static.aiquickdraw.com/tools/example/1795061456058_Q2aeF8S6.jpg\",\"prompt\":\"The
                              steam whistle shrieks and a thick plume of white
                              steam bursts from the chimney. The red driving
                              wheels begin to turn and the train slowly pulls
                              away from the platform, heading down the track
                              toward the misty mountains as clouds of steam roll
                              across the wet stones and drift through the
                              morning light. Sound: a loud, piercing steam
                              whistle, rhythmic chugging that gradually speeds
                              up, hissing steam and the metallic clank of wheels
                              on the rails. Static camera, cinematic
                              realism.\",\"resolution\":\"1080p\",\"fps\":24,\"duration\":10}","callBackUrl":"https://example.com/callback","model":"ltx/2-5-fast-image-to-video"}
                            failCode: '400'
                            failMsg: <error detail>
                            costTime: 12
                            creditsConsumed: 0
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
      x-apidog-folder: docs/en/Market/Video Models/LTX
      x-apidog-status: released
      x-run-in-apidog: https://app.apidog.com/web/project/1184766/apis/api-47248903-run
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
