# Seed Audio 1.5 Video Dubbing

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
      summary: Seed Audio 1.5 Video Dubbing
      deprecated: false
      description: >
        Seed Audio 1.5 Video Dubbing translates the speech in a video into
        another language. The model uses the parameter
        `model=bytedance/seed-audio-1-5-video-dubbing`.


        ## Fields


        | Required fields | Optional fields |

        |---|---|

        | `video_url`, `target_language` | `output_format` |


        ## Good to know


        - Omit fields that this model does not use, such as `prompt`,
        `reference_audio_urls`, `reference_image_url` or `audio_url`; sending
        them returns a parameter error (an empty string also counts as sent).

        - Parameter errors are returned right away with code `422` and no task
        is created.

        - Under heavy load a task may fail with "The service is busy. Please try
        again later."; retry later.


        ## Result format


        When the task succeeds, [Get Task
        Details](/market/common/get-task-detail) returns `resultJson` with
        `resultUrls`: one audio file in the selected `output_format`. Output
        links are kept for 14 days; download the files if you need to keep them.


        ## Common failure messages


        Common `failMsg` values when a task fails:


        | Category | failMsg |

        |---|---|

        | Content moderation | Your prompt, input media or the generated audio
        was flagged by content moderation. Please revise it and try again. |

        | Input download | Failed to download the input file. Make sure the URL
        is publicly accessible and try again. |

        | Input video | Invalid input video. Use an MP4 or MOV file of 4-360
        seconds, up to 200 MB, 12-60 fps, between about 480p and 1080p (width x
        height 407,696-2,086,876 pixels, each side 300-6000 px, aspect ratio
        0.4-2.5). |

        | No clear speech | No clear speech was found in the input media. Video
        Dubbing needs a video with clear Chinese or English speech, and
        reference audios need a clear voice. Please try another file. |

        | Video audio track | The video's audio track and picture have different
        lengths. Re-export the video so they match and try again. |

        | File size or length | The input file is too large or too long. Please
        compress or shorten it and try again. |

        | Unreadable file | The input file could not be read. Use a valid
        MP3/WAV audio, MP4/MOV video or a supported image format and try again.
        |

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
      operationId: bytedance-seed-audio-1-5-video-dubbing
      tags:
        - docs/en/Market/Music Models/Bytedance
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
                    `bytedance/seed-audio-1-5-video-dubbing`.
                  enum:
                    - bytedance/seed-audio-1-5-video-dubbing
                  default: bytedance/seed-audio-1-5-video-dubbing
                  x-apidog-enum:
                    - value: bytedance/seed-audio-1-5-video-dubbing
                      name: ''
                      description: ''
                  examples:
                    - bytedance/seed-audio-1-5-video-dubbing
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
                    - video_url
                    - target_language
                  properties:
                    video_url:
                      type: string
                      format: uri
                      description: >-
                        Required. MP4 / MOV, 4-360 s, up to 200 MB, 12-60 fps,
                        width x height 407,696-2,086,876 pixels (about 480p to
                        1080p; 2K / 4K not supported). Its speech is translated
                        into `target_language`.
                      examples:
                        - https://example.com/your-video.mp4
                    target_language:
                      type: string
                      enum:
                        - zh
                        - en
                        - ja
                        - ko
                        - de
                        - fr
                        - pt-BR
                        - th
                        - id
                        - vi
                        - ms
                        - fil
                        - it
                        - ru
                        - nl
                        - pl
                        - tr
                        - sv
                        - es-ES
                        - es-MX
                        - ar
                        - pt-PT
                        - fi
                        - da
                        - 'no'
                        - cs
                        - hu
                        - el
                        - ro
                        - hi
                      x-apidog-enum:
                        - value: zh
                          name: ''
                          description: ''
                        - value: en
                          name: ''
                          description: ''
                        - value: ja
                          name: ''
                          description: ''
                        - value: ko
                          name: ''
                          description: ''
                        - value: de
                          name: ''
                          description: ''
                        - value: fr
                          name: ''
                          description: ''
                        - value: pt-BR
                          name: ''
                          description: ''
                        - value: th
                          name: ''
                          description: ''
                        - value: id
                          name: ''
                          description: ''
                        - value: vi
                          name: ''
                          description: ''
                        - value: ms
                          name: ''
                          description: ''
                        - value: fil
                          name: ''
                          description: ''
                        - value: it
                          name: ''
                          description: ''
                        - value: ru
                          name: ''
                          description: ''
                        - value: nl
                          name: ''
                          description: ''
                        - value: pl
                          name: ''
                          description: ''
                        - value: tr
                          name: ''
                          description: ''
                        - value: sv
                          name: ''
                          description: ''
                        - value: es-ES
                          name: ''
                          description: ''
                        - value: es-MX
                          name: ''
                          description: ''
                        - value: ar
                          name: ''
                          description: ''
                        - value: pt-PT
                          name: ''
                          description: ''
                        - value: fi
                          name: ''
                          description: ''
                        - value: da
                          name: ''
                          description: ''
                        - value: 'no'
                          name: ''
                          description: ''
                        - value: cs
                          name: ''
                          description: ''
                        - value: hu
                          name: ''
                          description: ''
                        - value: el
                          name: ''
                          description: ''
                        - value: ro
                          name: ''
                          description: ''
                        - value: hi
                          name: ''
                          description: ''
                      description: >-
                        Required. The language to dub into. The source speech
                        must be Chinese or English (detected automatically).


                        Options: zh = Chinese; en = English; ja = Japanese; ko =
                        Korean; de = German; fr = French; pt-BR = Portuguese
                        (Brazil); th = Thai; id = Indonesian; vi = Vietnamese;
                        ms = Malay; fil = Filipino; it = Italian; ru = Russian;
                        nl = Dutch; pl = Polish; tr = Turkish; sv = Swedish;
                        es-ES = Spanish (Spain); es-MX = Spanish (Mexico); ar =
                        Arabic; pt-PT = Portuguese (Portugal); fi = Finnish; da
                        = Danish; no = Norwegian; cs = Czech; hu = Hungarian; el
                        = Greek; ro = Romanian; hi = Hindi
                      examples:
                        - ja
                    output_format:
                      type: string
                      enum:
                        - mp3
                        - wav
                      x-apidog-enum:
                        - value: mp3
                          name: ''
                          description: ''
                        - value: wav
                          name: ''
                          description: ''
                      description: 'Optional. Output audio format: `mp3` (default) or `wav`.'
                      default: mp3
                      examples:
                        - mp3
                  x-apidog-orders:
                    - video_url
                    - target_language
                    - output_format
                  x-apidog-ignore-properties: []
              x-apidog-orders:
                - model
                - callBackUrl
                - input
              x-apidog-ignore-properties: []
            example:
              model: bytedance/seed-audio-1-5-video-dubbing
              callBackUrl: https://your-domain.com/api/callback
              input:
                video_url: https://example.com/your-video.mp4
                target_language: ja
                output_format: mp3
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
        audioTaskCompleted:
          '{request.body#/callBackUrl}':
            post:
              description: >-
                The system sends this callback when the
                `bytedance/seed-audio-1-5-video-dubbing` task succeeds or fails.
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
                                - bytedance/seed-audio-1-5-video-dubbing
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
                                JSON string. On success it contains resultUrls.
                                Present only when state is success.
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
                            taskId: task_example_audio_webhook_001
                            model: bytedance/seed-audio-1-5-video-dubbing
                            state: success
                            param: >-
                              {"input":"{}","callBackUrl":"https://example.com/callback","model":"bytedance/seed-audio-1-5-video-dubbing"}
                            resultJson: >-
                              {"resultUrls":["https://example.com/generated-audio.mp3"]}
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
                            taskId: task_example_audio_webhook_001
                            model: bytedance/seed-audio-1-5-video-dubbing
                            state: fail
                            param: >-
                              {"input":"{}","callBackUrl":"https://example.com/callback","model":"bytedance/seed-audio-1-5-video-dubbing"}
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
      x-apidog-folder: docs/en/Market/Music Models/Bytedance
      x-apidog-status: released
      x-run-in-apidog: https://app.apidog.com/web/project/1184766/apis/api-47894524-run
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
