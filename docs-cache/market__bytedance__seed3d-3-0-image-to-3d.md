# Seed3D 3.0 Image to 3D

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
      summary: Seed3D 3.0 Image to 3D
      deprecated: false
      description: >
        Seed3D 3.0 Image to 3D turns photos of an object into a 3D model, either
        textured with PBR materials or untextured (white). The model uses the
        parameter `model=bytedance/seed3d-3-0-image-to-3d`. Try Seed3D 3.0 in
        the online playground and see pricing on the [Seed3D 3.0 API
        page](https://kie.ai/seed3d-3-0).


        ## Fields


        | Required fields | Optional fields |

        |---|---|

        | `front_image_url` | `back_image_url`, `left_image_url`,
        `right_image_url`, `top_image_url`, `bottom_image_url`,
        `geometry_quality`, `face_count`, `geometry_detail`, `texture`,
        `texture_resolution`, `file_format` |


        ## Good to know


        - `front_image_url` is required. Photos of the same object from other
        sides (`back_image_url`, `left_image_url`, `right_image_url`,
        `top_image_url`, `bottom_image_url`) are optional and help the model
        rebuild the sides that the front photo does not show. One object on a
        plain background works best.

        - `texture` defaults to `true` (a textured model with PBR materials).
        Set it to `false` for an untextured (white) model; `texture_resolution`
        is then ignored and `stl` becomes available in `file_format`.

        - `geometry_detail` can only be used when `geometry_quality` is `high`,
        `xhigh` or `ultra`.

        - `face_count` sets the target number of faces. The allowed range
        depends on `geometry_quality` (see the parameter description). If
        omitted, the model decides.

        - Omit fields that this model does not use, such as `mesh_url` or
        `preserve_uv`; sending them returns a parameter error.

        - Parameter errors are returned right away with code `422` and no task
        is created.

        - A task usually takes a few minutes. Higher `geometry_quality` and `8k`
        textures take longer; `ultra` is much slower.


        ::: tip[]

        The price depends on `geometry_quality` and on the texture option (`4k`,
        `8k`, or untextured when `texture` is `false`). `face_count`,
        `geometry_detail`, `file_format` and the number of view images do not
        change the price. Failed tasks are not charged. See
        [Pricing](https://kie.ai/pricing).

        :::


        ## Result format


        When the task succeeds, [Get Task
        Details](/market/common/get-task-detail) returns `resultJson` with one
        ZIP file in `resultUrls`. The ZIP contains the 3D model in the selected
        `file_format`:


        | `file_format` | Files in the ZIP |

        |---|---|

        | `glb` | `model.glb` (textures embedded) |

        | `usdz` | `model.usdz` |

        | `3mf` | `model.3mf` |

        | `stl` (untextured only) | `model.stl` |

        | `obj` | `model.obj`, `model.mtl` and texture images in `textures/` |

        | `fbx` | `model.fbx` and texture images in `textures/` |

        | `usd` | `model.usd` and texture images in `textures/` |


        Output links are temporary; download the file if you need to keep it.


        Example `resultJson`:


        ```json

        {
          "resultUrls": [
            "https://example.com/seed3d/model.zip"
          ]
        }

        ```


        ## Error codes


        The `code` returned when you create a task:


        | `code` | Meaning |

        |---|---|

        | 200 | Task created. Use `data.taskId` to query the result. |

        | 401 | Invalid or missing API key. |

        | 402 | Insufficient credits. |

        | 422 | Parameter error (for example a missing `front_image_url`, an
        unsupported value, `geometry_detail` with `low`/`medium`, or `stl` with
        a textured model). No task is created and nothing is charged. |

        | 429 | Rate limit exceeded. Retry later. |

        | 500 | The request could not be processed. Read `msg` and retry later.
        |


        ## Common failure messages


        Common `failMsg` values when a task fails:


        | Category | failMsg |

        |---|---|

        | Input download | Failed to download the input file. Make sure the URL
        is publicly accessible and try again. |

        | Content moderation | The input image or the generated model was
        flagged by content moderation (for example, a real person, or
        copyrighted or sensitive content). Please try another image. |

        | Service busy | The service is busy. Please try again later. |

        | Other errors | Internal Error, Please try again later. |


        ## Query Task Status


        After submitting a task, use the unified query endpoint to check
        progress and retrieve results:


        <Card title="Get Task Details" icon="lucide-search"
        href="/market/common/get-task-detail">
          Learn how to query task status and retrieve generation results
        </Card>


        ::: tip[]

        In production environments, it is recommended to use the callBackUrl
        parameter to receive automatic notifications upon completion, rather
        than polling the status API.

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
      operationId: bytedance-seed3d-3-0-image-to-3d
      tags:
        - docs/en/Market/3D Models/Bytedance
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
                    The model name used for generation. This endpoint must use
                    `bytedance/seed3d-3-0-image-to-3d`.
                  enum:
                    - bytedance/seed3d-3-0-image-to-3d
                  default: bytedance/seed3d-3-0-image-to-3d
                  x-apidog-enum:
                    - value: bytedance/seed3d-3-0-image-to-3d
                      name: ''
                      description: ''
                  examples:
                    - bytedance/seed3d-3-0-image-to-3d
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
                  description: Input parameters for the generation task.
                  required:
                    - front_image_url
                  properties:
                    front_image_url:
                      type: string
                      format: uri
                      maxLength: 2048
                      description: >-
                        Required. A publicly accessible image of the object seen
                        from the front. One object on a plain background works
                        best.
                      examples:
                        - https://example.com/your-object-front.jpg
                    back_image_url:
                      type: string
                      format: uri
                      maxLength: 2048
                      description: >-
                        Optional. An image of the same object seen from the
                        back.
                      examples:
                        - https://example.com/your-object-back.jpg
                    left_image_url:
                      type: string
                      format: uri
                      maxLength: 2048
                      description: >-
                        Optional. An image of the same object seen from the
                        left.
                      examples:
                        - https://example.com/your-object-left.jpg
                    right_image_url:
                      type: string
                      format: uri
                      maxLength: 2048
                      description: >-
                        Optional. An image of the same object seen from the
                        right.
                      examples:
                        - https://example.com/your-object-right.jpg
                    top_image_url:
                      type: string
                      format: uri
                      maxLength: 2048
                      description: Optional. An image of the same object seen from the top.
                      examples:
                        - https://example.com/your-object-top.jpg
                    bottom_image_url:
                      type: string
                      format: uri
                      maxLength: 2048
                      description: >-
                        Optional. An image of the same object seen from the
                        bottom.
                      examples:
                        - https://example.com/your-object-bottom.jpg
                    geometry_quality:
                      type: string
                      enum:
                        - low
                        - medium
                        - high
                        - xhigh
                        - ultra
                      x-apidog-enum:
                        - value: low
                          name: ''
                          description: ''
                        - value: medium
                          name: ''
                          description: ''
                        - value: high
                          name: ''
                          description: ''
                        - value: xhigh
                          name: ''
                          description: ''
                        - value: ultra
                          name: ''
                          description: ''
                      description: >-
                        Optional. Mesh detail level: `low`, `medium` (default),
                        `high`, `xhigh` or `ultra`. Higher levels give more
                        faces and finer geometry, take longer and cost more;
                        `ultra` is much slower.
                      default: medium
                      examples:
                        - medium
                    face_count:
                      type: integer
                      description: >-
                        Optional. Target number of faces. The allowed range
                        depends on `geometry_quality`: `low` 10,000-500,000;
                        `medium` 30,000-1,000,000; `high` 30,000-2,000,000;
                        `xhigh` 1,500,000-2,500,000; `ultra`
                        2,000,000-3,500,000. If omitted, the model decides.
                      examples:
                        - 500000
                    geometry_detail:
                      type: string
                      enum:
                        - micro
                        - smooth
                      x-apidog-enum:
                        - value: micro
                          name: ''
                          description: ''
                        - value: smooth
                          name: ''
                          description: ''
                      description: >-
                        Optional. Surface detail mode: `micro` or `smooth`. Only
                        available when `geometry_quality` is `high`, `xhigh` or
                        `ultra`.
                      examples:
                        - micro
                    texture:
                      type: boolean
                      default: true
                      examples:
                        - true
                      description: >-
                        Optional. `true` (default): a textured model with PBR
                        materials. `false`: an untextured (white) model;
                        `texture_resolution` is ignored.
                    texture_resolution:
                      type: string
                      enum:
                        - 4k
                        - 8k
                      x-apidog-enum:
                        - value: 4k
                          name: ''
                          description: ''
                        - value: 8k
                          name: ''
                          description: ''
                      description: >-
                        Optional. Texture resolution: `4k` (default) or `8k`.
                        Ignored when `texture` is `false`.
                      default: 4k
                      examples:
                        - 4k
                    file_format:
                      type: string
                      enum:
                        - glb
                        - obj
                        - usd
                        - usdz
                        - fbx
                        - 3mf
                        - stl
                      x-apidog-enum:
                        - value: glb
                          name: ''
                          description: ''
                        - value: obj
                          name: ''
                          description: ''
                        - value: usd
                          name: ''
                          description: ''
                        - value: usdz
                          name: ''
                          description: ''
                        - value: fbx
                          name: ''
                          description: ''
                        - value: 3mf
                          name: ''
                          description: ''
                        - value: stl
                          name: ''
                          description: ''
                      description: >-
                        Optional. Format of the 3D file in the result ZIP: `glb`
                        (default), `obj`, `usd`, `usdz`, `fbx`, `3mf`, or `stl`
                        (only when `texture` is `false`).
                      default: glb
                      examples:
                        - glb
                  x-apidog-orders:
                    - front_image_url
                    - back_image_url
                    - left_image_url
                    - right_image_url
                    - top_image_url
                    - bottom_image_url
                    - geometry_quality
                    - face_count
                    - geometry_detail
                    - texture
                    - texture_resolution
                    - file_format
                  x-apidog-ignore-properties: []
              x-apidog-orders:
                - model
                - callBackUrl
                - input
              x-apidog-ignore-properties: []
            example:
              model: bytedance/seed3d-3-0-image-to-3d
              callBackUrl: https://your-domain.com/api/callback
              input:
                front_image_url: https://example.com/your-object-front.jpg
                geometry_quality: medium
                texture: true
                texture_resolution: 4k
                file_format: glb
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
                  taskId: 5b0d3c9a7e2f41d68a1c4e7b9f2d6a03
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
        taskCompleted:
          '{request.body#/callBackUrl}':
            post:
              description: >-
                The system sends this callback when the
                `bytedance/seed3d-3-0-image-to-3d` task succeeds or fails.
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
                            200 indicates success; other values indicate failure
                            (for example 501).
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
                                - bytedance/seed3d-3-0-image-to-3d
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
                                JSON string. On success it contains resultUrls
                                with one ZIP file of the 3D model. Present only
                                when state is success.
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
                        summary: 3D model generated successfully
                        value:
                          code: 200
                          msg: Playground task completed successfully.
                          data:
                            taskId: task_example_3d_webhook_001
                            model: bytedance/seed3d-3-0-image-to-3d
                            state: success
                            param: >-
                              {"input":"{\"front_image_url\":\"https://example.com/your-object-front.jpg\",\"geometry_quality\":\"medium\",\"texture\":true,\"texture_resolution\":\"4k\",\"file_format\":\"glb\"}","callBackUrl":"https://example.com/callback","model":"bytedance/seed3d-3-0-image-to-3d"}
                            resultJson: >-
                              {"resultUrls":["https://example.com/seed3d/model.zip"]}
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
                            taskId: task_example_3d_webhook_001
                            model: bytedance/seed3d-3-0-image-to-3d
                            state: fail
                            param: >-
                              {"input":"{}","callBackUrl":"https://example.com/callback","model":"bytedance/seed3d-3-0-image-to-3d"}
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
      x-apidog-folder: docs/en/Market/3D Models/Bytedance
      x-apidog-status: released
      x-run-in-apidog: https://app.apidog.com/web/project/1184766/apis/api-48593917-run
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
