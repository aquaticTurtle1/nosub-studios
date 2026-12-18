# Ideogram 4.6 Dev Text to Image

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
      summary: Ideogram 4.6 Dev Text to Image
      deprecated: false
      description: >
        Generate an image from a text prompt with Ideogram 4.6 Dev. The model
        uses the parameter `model=ideogram/v4-6-dev-text-to-image`.


        ## Input


        - `prompt` (required): text prompt, 1–5000 characters.

        - `image_size` (optional): output size, default `auto`. Pass a preset
        name or a custom size; see Output size below.

        - `enable_prompt_expansion` (optional): `true` or `false`, default
        `true`. When on, your prompt is first rewritten into a more detailed
        description. If your prompt is already detailed, set it to `false`:
        generation is much faster.

        - `seed` (optional): an integer from 0 to 2147483647. If omitted, a
        random seed is used.


        ## Output size


        | `image_size` | Output size (width × height) |

        |---|---|

        | `auto` (default) | 2048×2048 |

        | `square_hd` | 1024×1024 |

        | `square` | 512×512 |

        | `portrait_4_3` | 768×1024 |

        | `portrait_16_9` | 576×1024 |

        | `landscape_4_3` | 1024×768 |

        | `landscape_16_9` | 1024×576 |

        | `{"width": W, "height": H}` | Custom size: each side 256–4096 px and a
        multiple of 32; the long side may be at most 6 times the short side
        (6:1) |


        4K output is only available with a custom size larger than 2048×2048
        (total pixels).


        ::: tip[]

        Billed per image by output size: outputs up to 2048×2048 pixels are
        billed at the 2K tier, larger outputs at the 4K tier. You are charged
        only after the image is generated successfully; failed tasks are not
        charged. See current prices on the [pricing
        page](https://kie.ai/pricing).

        :::


        ## Result


        When the task succeeds, [Get Task
        Details](/market/common/get-task-detail) (`GET
        /api/v1/jobs/recordInfo?taskId=<taskId>`) returns `resultJson` with the
        image URL in `resultUrls`.


        ```json

        {
          "code": 200,
          "msg": "success",
          "data": {
            "taskId": "c4e8a1f2b7d94e3a9f0b6d2c8e5a7b13",
            "model": "ideogram/v4-6-dev-text-to-image",
            "state": "success",
            "param": "{\"input\":\"{\\\"prompt\\\":\\\"A vintage travel poster for a seaside town called \\\\\\\"PORT ELLIS\\\\\\\": bold art-deco lettering across the top, a white lighthouse on a cliff at sunset, layered teal and coral hills, a few gulls in the sky, flat screen-print colors with fine paper grain.\\\",\\\"image_size\\\":\\\"auto\\\",\\\"enable_prompt_expansion\\\":true}\",\"callBackUrl\":\"https://your-domain.com/api/callback\",\"model\":\"ideogram/v4-6-dev-text-to-image\"}",
            "resultJson": "{\"resultUrls\":[\"https://tempfile.aiquickdraw.com/images/7c1e9a4b2d6f8e0a3b5c7d91.png\"]}",
            "failCode": null,
            "failMsg": null,
            "costTime": 21,
            "completeTime": 1797598021000,
            "createTime": 1797598000000
          }
        }

        ```


        ## Errors


        Rejected at submission: Create Task returns `code` 422 with a message.
        No task is created and nothing is charged.


        | msg | When |

        |---|---|

        | prompt is required and must be at most 5000 characters | `prompt` is
        longer than 5000 characters |

        | seed must be an integer between 0 and 2147483647 | `seed` is not an
        integer between 0 and 2147483647 |

        | num_images is not supported by Ideogram 4.6 Dev | A parameter this
        model does not support was passed. The same message, `<field> is not
        supported by Ideogram 4.6 Dev`, is returned for `num_images`, `quality`,
        `mask_url`, `background`, `transparent`, `edit_precision`,
        `context_window`, `context_window_box`, `enable_safety_checker` and
        `sync_mode` |


        Task failed: `state` is `fail`, and `failCode` / `failMsg` are returned
        by Get Task Details and in the callback. Failed tasks are not charged.


        | failCode | failMsg | When |

        |---|---|---|

        | 500 | The service is busy. Please try again later. | Too many requests
        are in progress at the same time, or the service is busy. The task fails
        and is not charged; retry later. When submitting in bulk, limit
        concurrency or retry failed tasks |

        | 500 | Internal Error, Please try again later. | An internal error
        occurred; retry later |


        ## Query Task Status


        After submitting a task with `model=ideogram/v4-6-dev-text-to-image`,
        use the unified query endpoint to check progress and retrieve results:


        <Card title="Get Task Details" icon="lucide-search"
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
      operationId: ideogram-v4-6-dev-text-to-image
      tags:
        - docs/en/Market/Image    Models/Ideogram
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
                    The model name to use for generation. Required field.


                    - Must be `ideogram/v4-6-dev-text-to-image` for this
                    endpoint
                  enum:
                    - ideogram/v4-6-dev-text-to-image
                  default: ideogram/v4-6-dev-text-to-image
                  examples:
                    - ideogram/v4-6-dev-text-to-image
                  x-apidog-enum:
                    - value: ideogram/v4-6-dev-text-to-image
                      name: ''
                      description: ''
                callBackUrl:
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
                  format: uri
                  type: string
                input:
                  type: object
                  description: Input parameters for the generation task
                  required:
                    - prompt
                  properties:
                    prompt:
                      type: string
                      minLength: 1
                      maxLength: 5000
                      description: Required. Text prompt, 1–5000 characters.
                      examples:
                        - >-
                          A vintage travel poster for a seaside town called
                          "PORT ELLIS": bold art-deco lettering across the top,
                          a white lighthouse on a cliff at sunset, layered teal
                          and coral hills, a few gulls in the sky, flat
                          screen-print colors with fine paper grain.
                    image_size:
                      description: >-
                        Output size. Optional, default `auto` (2048×2048).


                        - Preset name: `auto`, `square_hd` (1024×1024), `square`
                        (512×512), `portrait_4_3` (768×1024), `portrait_16_9`
                        (576×1024), `landscape_4_3` (1024×768), `landscape_16_9`
                        (1024×576)

                        - Or a custom size `{"width": W, "height": H}`: each
                        side 256–4096 px and a multiple of 32; the long side may
                        be at most 6 times the short side (6:1)

                        - 4K output is only available with a custom size larger
                        than 2048×2048 (total pixels)
                      default: auto
                      examples:
                        - auto
                      oneOf:
                        - title: Preset
                          type: string
                          enum:
                            - auto
                            - square_hd
                            - square
                            - portrait_4_3
                            - portrait_16_9
                            - landscape_4_3
                            - landscape_16_9
                          description: Preset size name.
                          x-apidog-enum:
                            - value: auto
                              name: ''
                              description: 2048×2048
                            - value: square_hd
                              name: ''
                              description: 1024×1024
                            - value: square
                              name: ''
                              description: 512×512
                            - value: portrait_4_3
                              name: ''
                              description: 768×1024
                            - value: portrait_16_9
                              name: ''
                              description: 576×1024
                            - value: landscape_4_3
                              name: ''
                              description: 1024×768
                            - value: landscape_16_9
                              name: ''
                              description: 1024×576
                        - title: Custom size
                          type: object
                          description: Custom output size in pixels.
                          required:
                            - width
                            - height
                          properties:
                            width:
                              type: integer
                              minimum: 256
                              maximum: 4096
                              multipleOf: 32
                              description: >-
                                Output width in pixels, 256–4096, a multiple of
                                32.
                              examples:
                                - 3072
                            height:
                              type: integer
                              minimum: 256
                              maximum: 4096
                              multipleOf: 32
                              description: >-
                                Output height in pixels, 256–4096, a multiple of
                                32.
                              examples:
                                - 2048
                          x-apidog-orders:
                            - width
                            - height
                          x-apidog-ignore-properties: []
                    enable_prompt_expansion:
                      type: boolean
                      default: true
                      description: >-
                        Optional, default `true`. Rewrites your prompt into a
                        more detailed description before generating. If your
                        prompt is already detailed, set it to `false`:
                        generation is much faster.
                      examples:
                        - true
                    seed:
                      type: integer
                      minimum: 0
                      maximum: 2147483647
                      description: >-
                        Optional. Random seed, an integer from 0 to 2147483647.
                        A random seed is used when omitted.
                  x-apidog-orders:
                    - prompt
                    - image_size
                    - enable_prompt_expansion
                    - seed
                  x-apidog-ignore-properties: []
              x-apidog-orders:
                - model
                - callBackUrl
                - input
              x-apidog-ignore-properties: []
            example:
              model: ideogram/v4-6-dev-text-to-image
              callBackUrl: https://your-domain.com/api/callback
              input:
                prompt: >-
                  A vintage travel poster for a seaside town called "PORT
                  ELLIS": bold art-deco lettering across the top, a white
                  lighthouse on a cliff at sunset, layered teal and coral hills,
                  a few gulls in the sky, flat screen-print colors with fine
                  paper grain.
                image_size: auto
                enable_prompt_expansion: true
      responses:
        '200':
          description: Request successful.
          content:
            application/json:
              schema:
                allOf:
                  - $ref: '#/components/schemas/ApiResponseWithRecordId'
              example:
                code: 200
                msg: success
                data:
                  taskId: c4e8a1f2b7d94e3a9f0b6d2c8e5a7b13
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
      security: []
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
                            200 indicates success; any other value indicates
                            failure (e.g., 501).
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
                            completeTime:
                              type: integer
                              format: int64
                              description: >-
                                Task completion time, represented as a Unix
                                timestamp in milliseconds
                              example: 1797598021000
                            costTime:
                              type: integer
                              description: >-
                                Processing time in seconds. Present on both
                                success and failure callbacks.
                              example: 21
                            createTime:
                              type: integer
                              format: int64
                              description: >-
                                Task creation time, represented as a Unix
                                timestamp in milliseconds
                              example: 1797598000000
                            creditsConsumed:
                              type: number
                              format: double
                              description: >-
                                Credits consumed by the task; 0 for failed
                                tasks.
                            model:
                              type: string
                              description: Image generation model used for the task
                              example: ideogram/v4-6-dev-text-to-image
                            param:
                              type: string
                              description: >-
                                Parameters submitted when creating the task, in
                                JSON string format
                              example: >-
                                {"input":"{\"prompt\":\"A vintage travel poster
                                for a seaside town called \\\"PORT ELLIS\\\":
                                bold art-deco lettering across the top, a white
                                lighthouse on a cliff at sunset, layered teal
                                and coral hills, a few gulls in the sky, flat
                                screen-print colors with fine paper
                                grain.\",\"image_size\":\"auto\",\"enable_prompt_expansion\":true}","callBackUrl":"https://your-domain.com/api/callback","model":"ideogram/v4-6-dev-text-to-image"}
                            resultJson:
                              type: string
                              description: >-
                                Image generation result in JSON string format.
                                resultUrls contains the list of generated image
                                URLs. Present only when state is success.
                              example: >-
                                {"resultUrls":["https://tempfile.aiquickdraw.com/images/7c1e9a4b2d6f8e0a3b5c7d91.png"]}
                            state:
                              type: string
                              description: Task status
                              enum:
                                - success
                                - fail
                              example: success
                            taskId:
                              type: string
                              description: Task ID
                              example: c4e8a1f2b7d94e3a9f0b6d2c8e5a7b13
                            updateTime:
                              type: integer
                              format: int64
                              description: >-
                                Use completeTime as the completion time;
                                updateTime may equal createTime.
                              example: 1797598021000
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
                            taskId: c4e8a1f2b7d94e3a9f0b6d2c8e5a7b13
                            model: ideogram/v4-6-dev-text-to-image
                            state: success
                            param: >-
                              {"input":"{\"prompt\":\"A vintage travel poster
                              for a seaside town called \\\"PORT ELLIS\\\": bold
                              art-deco lettering across the top, a white
                              lighthouse on a cliff at sunset, layered teal and
                              coral hills, a few gulls in the sky, flat
                              screen-print colors with fine paper
                              grain.\",\"image_size\":\"auto\",\"enable_prompt_expansion\":true}","callBackUrl":"https://your-domain.com/api/callback","model":"ideogram/v4-6-dev-text-to-image"}
                            resultJson: >-
                              {"resultUrls":["https://tempfile.aiquickdraw.com/images/7c1e9a4b2d6f8e0a3b5c7d91.png"]}
                            completeTime: 1797598021000
                            createTime: 1797598000000
                            costTime: 21
                            updateTime: 1797598021000
                      failure:
                        summary: Failure
                        value:
                          code: 501
                          msg: Playground task failed.
                          data:
                            taskId: c4e8a1f2b7d94e3a9f0b6d2c8e5a7b13
                            model: ideogram/v4-6-dev-text-to-image
                            state: fail
                            param: >-
                              {"input":"{\"prompt\":\"A vintage travel poster
                              for a seaside town called \\\"PORT ELLIS\\\": bold
                              art-deco lettering across the top, a white
                              lighthouse on a cliff at sunset, layered teal and
                              coral hills, a few gulls in the sky, flat
                              screen-print colors with fine paper
                              grain.\",\"image_size\":\"auto\",\"enable_prompt_expansion\":true}","callBackUrl":"https://your-domain.com/api/callback","model":"ideogram/v4-6-dev-text-to-image"}
                            failCode: '500'
                            failMsg: <error detail>
                            completeTime: 1797598021000
                            createTime: 1797598000000
                            costTime: 21
                            updateTime: 1797598021000
              responses:
                '200':
                  description: Callback received successfully
      x-apidog-folder: docs/en/Market/Image    Models/Ideogram
      x-apidog-status: released
      x-run-in-apidog: https://app.apidog.com/web/project/1184766/apis/api-48727990-run
components:
  schemas:
    ApiResponseWithRecordId:
      type: object
      properties:
        code:
          type: integer
          enum:
            - 200
            - 401
            - 402
            - 404
            - 422
            - 429
            - 455
            - 500
            - 501
            - 505
          description: >-
            Status code of the request. The HTTP status is 200 even when the
            request fails, so always check this field: 200 means success; any
            other value means the request failed and msg describes the reason.
            Common values: 401 invalid or missing API key; 402 insufficient
            credits; 429 rate limit exceeded; 422 or 500 the request could not
            be processed (read msg and check your parameters before retrying).
        msg:
          type: string
          description: Response message, error description when failed
          examples:
            - success
        data:
          type: object
          properties:
            taskId:
              type: string
              description: >-
                Task ID, can be used with Get Task Details endpoint to query
                task status
            recordId:
              type: string
              description: Record ID, can be used to get the record details
          x-apidog-orders:
            - taskId
            - recordId
          x-apidog-ignore-properties: []
      x-apidog-orders:
        - code
        - msg
        - data
      title: response with recordId
      required:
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
