# Kie - Video Upscale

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
      summary: Kie - Video Upscale
      deprecated: false
      description: >
        Upscale a source video to `1080P`, `2K`, or `4K` while keeping the
        original aspect ratio, frame rate, frame count, and audio.


        `resolution` is an **output box**. The source is fitted into the
        selected box until one side meets the edge; the picture is not cropped.
        If the source is larger than that box, it is scaled down to the box and
        enhanced; if it already matches the box, it is enhanced at the same
        size. The output always matches the box you select.


        ## Input limits


        - Publicly downloadable HTTP(S) video URL

        - File size ≤ 50 MB

        - Duration ≤ 60 seconds

        - Accepted formats: MP4, MOV, and MKV

        - Duration and file size are validated after download, so over-limit
        videos fail the task rather than the submit request


        ## Output


        | resolution | Landscape box | Portrait box |

        |---|---|---|

        | `1080P` | 1920×1080 | 1080×1920 |

        | `2K` (default) | 2560×1440 | 1440×2560 |

        | `4K` | 3840×2160 | 2160×3840 |


        - Container: MP4 (H.264 + AAC). Audio is preserved when the source has a
        soundtrack

        - Width and height are always even

        - Result URL expires after about 14 days — download and store it if you
        need it longer

        - Processing time scales with frame count and output pixels (a ~8s 1080p
        clip to 2K is typically around 30–40 seconds of processing, excluding
        queue)


        ## Create Task


        Submit with `model=video/upscale` on the unified task endpoint.


        <Card title="Get Task Details" icon="lucide-search"
        href="/market/common/get-task-detail">
          After submission, use the unified query endpoint to check task progress and retrieve results
        </Card>


        ::: tip[]

        For production use, we recommend providing the `callBackUrl` parameter
        so your service can receive completion notifications instead of polling
        for task status. Callbacks may be delivered more than once — deduplicate
        by `taskId`.

        :::


        ## Related Resources


        <CardGroup cols={2}>
          <Card title="Market Overview" icon="lucide-store" href="/market/quickstart">
            Explore all available models
          </Card>
          <Card title="Common API" icon="lucide-cog" href="/common-api/get-account-credits">
            View account usage
          </Card>
        </CardGroup>
      operationId: kie-video-upscale
      tags:
        - docs/en/Market/Video Models/Kie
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
                  enum:
                    - video/upscale
                  default: video/upscale
                  description: |-
                    The model name to use for generation. Required field.

                    - Must be `video/upscale` for this endpoint
                  examples:
                    - video/upscale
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

                    - Callbacks may be delivered more than once — deduplicate by
                    `taskId`

                    - To ensure callback security, see [Webhook Verification
                    Guide](/common-api/webhook-verification) for signature
                    verification implementation
                  examples:
                    - https://your-domain.com/api/callback
                input:
                  type: object
                  description: Input parameters for the generation task
                  properties:
                    video_url:
                      type: string
                      description: >-
                        URL of the video to upscale. Required.


                        - Must be a publicly downloadable HTTP(S) URL

                        - Max file size: 50 MB; max duration: 60 seconds

                        - Accepted formats: MP4, MOV, and MKV

                        - Use a file URL after upload, not the file content
                        itself
                      examples:
                        - >-
                          https://file.aiquickdraw.com/custom-page/akr/section-images/1758166466095hvbwkrpw.mp4
                    resolution:
                      type: string
                      enum:
                        - 1080P
                        - 2K
                        - 4K
                      default: 2K
                      description: >-
                        Target output box. Optional. Allowed values: `1080P`,
                        `2K`, `4K` (uppercase, exactly as shown). Default: `2K`.


                        - This is an output box: the source is fitted into the
                        box while preserving aspect ratio; nothing is cropped

                        - Sources larger than the box are scaled down to the box
                        and enhanced; sources already at the box are enhanced
                        only, so the output always matches the selected box

                        - Landscape boxes: 1080P 1920×1080, 2K 2560×1440, 4K
                        3840×2160; portrait boxes are rotated 90°
                      examples:
                        - 2K
                  required:
                    - video_url
                  x-apidog-orders:
                    - video_url
                    - resolution
                  x-apidog-ignore-properties: []
              x-apidog-orders:
                - model
                - callBackUrl
                - input
              x-apidog-ignore-properties: []
            example:
              model: video/upscale
              callBackUrl: https://your-domain.com/api/callback
              input:
                video_url: >-
                  https://file.aiquickdraw.com/custom-page/akr/section-images/1758166466095hvbwkrpw.mp4
                resolution: 2K
      responses:
        '200':
          description: Request successful
          content:
            application/json:
              schema:
                allOf:
                  - $ref: '#/components/schemas/response%20not%20with%20recordId'
              example:
                code: 200
                msg: success
                data:
                  taskId: task_kie_video_upscale_example
          headers: {}
          x-apidog-name: ''
        '500':
          description: Server error.
          content:
            application/json:
              schema:
                type: object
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

                      - **408**: Timeout - No result has been returned for over
                      10 minutes.

                      - **422**: Validation Error - The request parameters
                      failed validation checks

                      - **429**: Rate Limited - Request limit has been exceeded
                      for this resource

                      - **455**: Service Unavailable - System is currently
                      undergoing maintenance

                      - **500**: Server Error - An unexpected error occurred
                      while processing the request

                      - **501**: Generation Failed - Content generation task
                      failed

                      - **505**: Feature Disabled - The requested feature is
                      currently disabled
                  msg:
                    type: string
                    description: Response message, error description when failed
                  data:
                    type: object
                    properties: {}
                    x-apidog-orders: []
                    x-apidog-ignore-properties: []
                x-apidog-orders:
                  - code
                  - msg
                  - data
                required:
                  - code
                  - msg
                  - data
                x-apidog-ignore-properties: []
              example:
                code: 500
                msg: >-
                  Server Error - An unexpected error occurred while processing
                  the request
                data: null
          headers: {}
          x-apidog-name: Error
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
                The system sends this callback when the `video/upscale` task
                succeeds or fails.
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
                                - video/upscale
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
                                JSON string containing resultUrls when
                                successful. Present only when state is success.
                                Result URLs expire after about 14 days.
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
                    examples:
                      success:
                        summary: Task completed successfully
                        value:
                          code: 200
                          msg: Playground task completed successfully.
                          data:
                            taskId: task_example_video_webhook_001
                            model: video/upscale
                            state: success
                            param: >-
                              {"input": "{\"video_url\":
                              \"https://example.com/input-video.mp4\",
                              \"resolution\": \"2K\"}", "callBackUrl":
                              "https://example.com/callback", "model":
                              "video/upscale"}
                            resultJson: >-
                              {"resultUrls":
                              ["https://example.com/generated-video.mp4"]}
                            costTime: 35
                            completeTime: 1234567890
                            createTime: 1234560000
                            updateTime: 1234567890
                      failure:
                        summary: Task failed
                        value:
                          code: 501
                          msg: Playground task failed.
                          data:
                            taskId: task_example_video_webhook_001
                            model: video/upscale
                            state: fail
                            param: >-
                              {"input": "{\"video_url\":
                              \"https://example.com/input-video.mp4\",
                              \"resolution\": \"2K\"}", "callBackUrl":
                              "https://example.com/callback", "model":
                              "video/upscale"}
                            failCode: '400'
                            failMsg: <error detail>
                            costTime: 12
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
      x-apidog-folder: docs/en/Market/Video Models/Kie
      x-apidog-status: released
      x-run-in-apidog: https://app.apidog.com/web/project/1184766/apis/api-46785907-run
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
