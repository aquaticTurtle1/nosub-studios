# Google - Nano Banana 3 Upscale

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
      summary: Google - Nano Banana 3 Upscale
      deprecated: false
      description: >-
        Upscale an image to 2K, 4K, or 8K with Google's Nano Banana 3 while
        keeping the original composition and aspect ratio. Send one image; no
        prompt is needed. The model uses the parameter `"model":
        "nano-banana-3-upscale"`.


        ## Output


        - `resultJson.resultUrls` contains one upscaled image.

        - The output keeps the composition and aspect ratio of the input image.

        - The output resolution is set by `resolution` (default `2K`), and the
        file format by `output_format` (default `auto`, which returns JPEG).


        ::: tip[]

        Billing is based on the target resolution (`resolution`). See
        [Pricing](https://kie.ai/pricing).

        :::


        ## Query Task Status


        After submitting a task, use the unified query endpoint to check
        progress and retrieve results:


        <Card title="Get Task Details" icon="lucide-list-checks"
        href="/market/common/get-task-detail">
          Learn how to query task status and retrieve generation results
        </Card>


        ::: tip[]

        For production use, we recommend using the `callBackUrl` parameter to
        receive automatic notifications when generation completes, rather than
        polling the status endpoint.

        :::


        ## Related Resources


        <CardGroup cols={2}>
          <Card title="Market Overview" icon="lucide-store" href="/market/quickstart">
            Explore all available models
          </Card>
          <Card title="Common API" icon="lucide-cog" href="/common-api/get-account-credits">
            Check credits and account usage
          </Card>
        </CardGroup>
      operationId: nano-banana-3-upscale
      tags:
        - docs/en/Market/Image    Models/Google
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
                  description: |-
                    The model name to use for this task. Required field.

                    - Must be `nano-banana-3-upscale` for this endpoint
                  enum:
                    - nano-banana-3-upscale
                  default: nano-banana-3-upscale
                  examples:
                    - nano-banana-3-upscale
                callBackUrl:
                  type: string
                  format: uri
                  description: >-
                    The URL to receive task completion updates. Optional but
                    recommended for production use.


                    - System will POST task status and results to this URL when
                    the task completes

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
                  description: Input parameters for the task
                  required:
                    - image_url
                  properties:
                    image_url:
                      type: string
                      format: uri
                      description: >-
                        URL of the image to upscale. Required.


                        - Exactly 1 image

                        - Accepted types: PNG, JPEG; max 50 MB

                        - Each side 16 to 16,384 px; total pixels at most
                        8192×8192; aspect ratio between 1:8 and 8:1

                        - Must be a publicly accessible URL; pass the file URL
                        (after upload), not file contents
                    resolution:
                      type: string
                      enum:
                        - 2K
                        - 4K
                        - 8K
                      default: 2K
                      description: >-
                        Target resolution of the upscaled image. Optional.


                        - `2K`, `4K`, or `8K`

                        - `8K` works best with source images at 2K or above;
                        smaller images can also be upscaled to `8K`, which takes
                        longer

                        - Default: `2K`
                    output_format:
                      type: string
                      enum:
                        - auto
                        - jpeg
                        - png
                        - webp
                      default: auto
                      description: |-
                        File format of the upscaled image. Optional.

                        - `auto`: returns JPEG
                        - `jpeg`: JPEG image
                        - `png`: PNG image
                        - `webp`: WEBP image
                        - Default: `auto`
                  x-apidog-orders:
                    - image_url
                    - resolution
                    - output_format
                  x-apidog-ignore-properties: []
              x-apidog-orders:
                - model
                - callBackUrl
                - input
              x-apidog-ignore-properties: []
            example:
              model: nano-banana-3-upscale
              callBackUrl: https://your-domain.com/api/callback
              input:
                image_url: https://example.com/images/photo.jpg
                resolution: 4K
                output_format: png
      responses:
        '200':
          description: Request successful.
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
                      Status code of the request. The HTTP status is 200 even
                      when the request fails, so always check this field: 200
                      means success; any other value means the request failed
                      and msg describes the reason. Common values: 401 invalid
                      or missing API key; 402 insufficient credits; 429 rate
                      limit exceeded; 422 or 500 the request could not be
                      processed (read msg and check your parameters before
                      retrying).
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
                          The task ID can be used with the "Get Task Details"
                          endpoint to query the task status.
                        examples:
                          - e2a7c4f9b05d4718a3c6f1d8e9b2047c
                    x-apidog-orders:
                      - taskId
                    x-apidog-ignore-properties: []
                x-apidog-orders:
                  - code
                  - msg
                  - data
                x-apidog-ignore-properties: []
              example:
                code: 200
                msg: success
                data:
                  taskId: e2a7c4f9b05d4718a3c6f1d8e9b2047c
          headers: {}
          x-apidog-name: Success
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
            required: true
            schemeGroups:
              - id: _K68pFi7DJw9f1w8M0nIP
                schemeIds:
                  - BearerAuth
            use:
              id: _K68pFi7DJw9f1w8M0nIP
      callbacks:
        onImageGenerated:
          '{$request.body#/callBackUrl}':
            post:
              summary: Image Upscale Callback
              description: Sent when the task succeeds or fails.
              requestBody:
                required: true
                content:
                  application/json:
                    schema:
                      type: object
                      properties:
                        code:
                          type: integer
                          description: >-
                            200: success. 501: failure; see data.failCode and
                            data.failMsg.
                          enum:
                            - 200
                            - 501
                        msg:
                          type: string
                          description: Status message
                          example: Playground task completed successfully.
                        data:
                          type: object
                          properties:
                            taskId:
                              type: string
                              description: Task ID
                              example: e2a7c4f9b05d4718a3c6f1d8e9b2047c
                            model:
                              type: string
                              description: Model used for the task
                              example: nano-banana-3-upscale
                            state:
                              type: string
                              enum:
                                - success
                                - fail
                              description: Task status
                              example: success
                            param:
                              type: string
                              description: >-
                                Parameters submitted when creating the task, in
                                JSON string format
                              example: >-
                                {"input":"{\"image_url\":\"https://example.com/images/photo.jpg\",\"resolution\":\"4K\",\"output_format\":\"png\"}","callBackUrl":"https://your-domain.com/api/callback","model":"nano-banana-3-upscale"}
                            resultJson:
                              type: string
                              description: >-
                                Result in JSON string format. Present only when
                                state is success. After parsing, resultUrls
                                contains one upscaled image that keeps the
                                composition and aspect ratio of the input image.
                              example: >-
                                {"resultUrls":["https://example.com/results/nb3-upscale-4k.png"]}
                            completeTime:
                              type: integer
                              format: int64
                              description: >-
                                Task completion time, represented as a Unix
                                timestamp in milliseconds
                            createTime:
                              type: integer
                              format: int64
                              description: >-
                                Task creation time, represented as a Unix
                                timestamp in milliseconds
                            costTime:
                              type: integer
                              description: >-
                                Processing time in seconds. Present on both
                                success and failure callbacks.
                            creditsConsumed:
                              type: number
                              format: double
                              description: >-
                                Credits consumed by the task; 0 for failed
                                tasks.
                            updateTime:
                              type: integer
                              format: int64
                              description: >-
                                Use completeTime as the completion time;
                                updateTime may equal createTime.
                            failCode:
                              type: string
                              description: >-
                                Failure code, a numeric string such as "400" or
                                "500". Present only when state is fail.
                              example: '500'
                            failMsg:
                              type: string
                              description: Failure reason. Present only when state is fail.
                              example: <error detail>
                    examples:
                      success:
                        summary: Success
                        value:
                          code: 200
                          msg: Playground task completed successfully.
                          data:
                            taskId: e2a7c4f9b05d4718a3c6f1d8e9b2047c
                            model: nano-banana-3-upscale
                            state: success
                            param: >-
                              {"input":"{\"image_url\":\"https://example.com/images/photo.jpg\",\"resolution\":\"4K\",\"output_format\":\"png\"}","callBackUrl":"https://your-domain.com/api/callback","model":"nano-banana-3-upscale"}
                            resultJson: >-
                              {"resultUrls":["https://example.com/results/nb3-upscale-4k.png"]}
                      failure:
                        summary: Failure
                        value:
                          code: 501
                          msg: Playground task failed.
                          data:
                            taskId: e2a7c4f9b05d4718a3c6f1d8e9b2047c
                            model: nano-banana-3-upscale
                            state: fail
                            param: >-
                              {"input":"{\"image_url\":\"https://example.com/images/photo.jpg\",\"resolution\":\"4K\",\"output_format\":\"png\"}","callBackUrl":"https://your-domain.com/api/callback","model":"nano-banana-3-upscale"}
                            failCode: '500'
                            failMsg: <error detail>
                            creditsConsumed: 0
              responses:
                '200':
                  description: Callback received successfully
      x-apidog-folder: docs/en/Market/Image    Models/Google
      x-apidog-status: released
      x-run-in-apidog: https://app.apidog.com/web/project/1184766/apis/api-48367991-run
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
