# Google - Nano Banana 3 Layer Decomposition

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
      summary: Google - Nano Banana 3 Layer Decomposition
      deprecated: false
      description: >-
        Split one image into layers with Google's Nano Banana 3: a background
        image with the elements removed, plus one transparent PNG for each
        visual element, each at the same position as in the original. Use the
        layers to swap the background or edit one element without touching the
        rest. The model uses the parameter `"model":
        "nano-banana-3-layer-decomposition"`.


        ## Output


        - `resultJson.resultUrls` contains multiple images, listed in the order
        they are returned: one background image with the elements removed, plus
        one transparent PNG per element.

        - By default the model decides how many layers to return. Set
        `num_layers` (3–6, including the background) to request a specific
        total, or use `layer_prompts` to describe each layer (3–6 items, the
        first for the background) and have the layers split following those
        descriptions.

        - All layers are PNG files: the background layer is opaque and each
        element layer is transparent.

        - Each element layer keeps its position from the original image, so
        stacking the element layers over the background rebuilds the
        composition.

        - The output resolution of each layer is set by `resolution` (default
        1K), and its aspect ratio by `aspect_ratio` (default `auto`).


        ::: tip[]

        Billing is based on the number of layers actually returned (the
        background counts as one layer), priced per layer by the `resolution`
        tier. See [Pricing](https://kie.ai/pricing).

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
      operationId: nano-banana-3-layer-decomposition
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
                  description: >-
                    The model name to use for this task. Required field.


                    - Must be `nano-banana-3-layer-decomposition` for this
                    endpoint
                  enum:
                    - nano-banana-3-layer-decomposition
                  default: nano-banana-3-layer-decomposition
                  examples:
                    - nano-banana-3-layer-decomposition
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
                        URL of the image to split into layers. Required.


                        - Exactly 1 image

                        - Accepted types: PNG, JPEG; max 50 MB

                        - Must be a publicly accessible URL; pass the file URL
                        (after upload), not file contents
                    prompt:
                      type: string
                      maxLength: 2000
                      description: >-
                        Instructions for which elements to separate. Optional.


                        - When omitted, each visual element is placed on its own
                        transparent layer, at the same position as in the
                        original image

                        - Use it to name the elements you want on separate
                        layers, for example the main character, the products on
                        the shelf, or the title text

                        - Up to 2,000 characters
                    resolution:
                      type: string
                      enum:
                        - 1K
                        - 2K
                        - 4K
                        - 8K
                      default: 1K
                      description: >-
                        Resolution tier of each output layer. Optional.


                        - `1K`: 1024×1024 at 1:1

                        - `2K`: 2048×2048 at 1:1

                        - `4K`: 4096×4096 at 1:1

                        - `8K`: 8192×8192 at 1:1

                        - Tiers are defined by pixel area, so other aspect
                        ratios keep about the same area (for example, 16:9 at 8K
                        is 10880×6120)

                        - Use an uppercase `K`

                        - Default: `1K`

                        - Higher tiers take longer to generate
                    aspect_ratio:
                      type: string
                      enum:
                        - auto
                        - '1:1'
                        - '2:3'
                        - '3:2'
                        - '3:4'
                        - '4:3'
                        - '4:5'
                        - '5:4'
                        - '9:16'
                        - '16:9'
                        - '21:9'
                        - '1:4'
                        - '4:1'
                        - '1:8'
                        - '8:1'
                      default: auto
                      description: >-
                        Aspect ratio of each output layer. Optional.


                        - `auto`: usually follows the source image

                        - For best results, set it to the source image's aspect
                        ratio

                        - Default: `auto`
                    num_layers:
                      default: auto
                      description: >-
                        Total layers including the background. For images with
                        only a few distinct elements, use auto or a smaller
                        number. Optional.


                        - An integer from 3 to 6 (for example `4` = background +
                        3 element layers), or `"auto"` to let the model decide

                        - Billing follows the number of layers actually returned

                        - Default: `auto`


                        Related parameters:

                        - `layer_prompts`: when both are set, use `auto` or the
                        number of items in `layer_prompts`
                      oneOf:
                        - type: integer
                          minimum: 3
                          maximum: 6
                          title: Layer count
                        - type: string
                          enum:
                            - auto
                          title: Auto
                    layer_prompts:
                      type: array
                      items:
                        type: string
                        minLength: 1
                        maxLength: 500
                      minItems: 3
                      maxItems: 6
                      description: >-
                        Descriptions of the layers to separate, one item per
                        layer. Optional.


                        - 3 to 6 items: the first item describes the background
                        layer, and each following item describes one element
                        layer

                        - Each item is 1 to 500 characters and cannot be blank

                        - When set, the layers are split following the
                        descriptions, item by item: the background layer first,
                        then the element layers in the order of the items


                        Related parameters:

                        - `num_layers`: when both are set, `num_layers` must be
                        `auto` or equal to the number of items
                  x-apidog-orders:
                    - image_url
                    - prompt
                    - resolution
                    - aspect_ratio
                    - num_layers
                    - layer_prompts
                  x-apidog-ignore-properties: []
              x-apidog-orders:
                - model
                - callBackUrl
                - input
              x-apidog-ignore-properties: []
            examples:
              '1':
                value:
                  model: nano-banana-3-layer-decomposition
                  callBackUrl: https://your-domain.com/api/callback
                  input:
                    image_url: https://example.com/images/bakery-window.jpg
                    prompt: >-
                      Put the baker, the tray of croissants, and the hanging
                      shop sign on separate layers.
                    resolution: 2K
                    num_layers: 4
                summary: Example 1
              '2':
                value:
                  model: nano-banana-3-layer-decomposition
                  callBackUrl: https://your-domain.com/api/callback
                  input:
                    image_url: https://example.com/images/bakery-window.jpg
                    layer_prompts:
                      - >-
                        The bakery window and the street behind it, with the
                        baker and the croissants removed
                      - The baker in a white apron
                      - The tray of croissants on the counter
                    resolution: 2K
                summary: Example 2 (layer_prompts)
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
              summary: Image Generation Callback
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
                              example: nano-banana-3-layer-decomposition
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
                                {"input":"{\"image_url\":\"https://example.com/images/bakery-window.jpg\",\"prompt\":\"Put
                                the baker, the tray of croissants, and the
                                hanging shop sign on separate
                                layers.\",\"resolution\":\"2K\",\"num_layers\":4}","callBackUrl":"https://your-domain.com/api/callback","model":"nano-banana-3-layer-decomposition"}
                            resultJson:
                              type: string
                              description: >-
                                Result in JSON string format. Present only when
                                state is success. After parsing, resultUrls
                                lists all layers in the order they are returned:
                                a background image with the elements removed,
                                then one transparent layer per element. All
                                layers are PNG files (the background layer is
                                opaque). By default the model decides the number
                                of layers; num_layers or layer_prompts can set
                                it.
                              example: >-
                                {"resultUrls":["https://example.com/results/nb3-layers-background.png","https://example.com/results/nb3-layers-baker.png","https://example.com/results/nb3-layers-croissants.png","https://example.com/results/nb3-layers-shop-sign.png"]}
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
                            model: nano-banana-3-layer-decomposition
                            state: success
                            param: >-
                              {"input":"{\"image_url\":\"https://example.com/images/bakery-window.jpg\",\"prompt\":\"Put
                              the baker, the tray of croissants, and the hanging
                              shop sign on separate
                              layers.\",\"resolution\":\"2K\",\"num_layers\":4}","callBackUrl":"https://your-domain.com/api/callback","model":"nano-banana-3-layer-decomposition"}
                            resultJson: >-
                              {"resultUrls":["https://example.com/results/nb3-layers-background.png","https://example.com/results/nb3-layers-baker.png","https://example.com/results/nb3-layers-croissants.png","https://example.com/results/nb3-layers-shop-sign.png"]}
                      failure:
                        summary: Failure
                        value:
                          code: 501
                          msg: Playground task failed.
                          data:
                            taskId: e2a7c4f9b05d4718a3c6f1d8e9b2047c
                            model: nano-banana-3-layer-decomposition
                            state: fail
                            param: >-
                              {"input":"{\"image_url\":\"https://example.com/images/bakery-window.jpg\",\"prompt\":\"Put
                              the baker, the tray of croissants, and the hanging
                              shop sign on separate
                              layers.\",\"resolution\":\"2K\",\"num_layers\":4}","callBackUrl":"https://your-domain.com/api/callback","model":"nano-banana-3-layer-decomposition"}
                            failCode: '500'
                            failMsg: <error detail>
                            creditsConsumed: 0
              responses:
                '200':
                  description: Callback received successfully
      x-apidog-folder: docs/en/Market/Image    Models/Google
      x-apidog-status: released
      x-run-in-apidog: https://app.apidog.com/web/project/1184766/apis/api-48242908-run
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
