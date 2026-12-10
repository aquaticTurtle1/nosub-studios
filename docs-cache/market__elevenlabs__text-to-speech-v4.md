# Elevenlabs Text to Speech V4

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
      summary: Elevenlabs Text to Speech V4
      deprecated: false
      description: >-
        Generate natural, expressive speech with **ElevenLabs Eleven v4**, the
        quality-first ElevenLabs voice model.


        - 90+ languages, with automatic language detection

        - Single-speaker speech (`text` + `voice`) or multi-speaker dialogue
        (`dialogue`) through the same endpoint

        - Inline audio tags such as `[laughs]`, `[whispers]`, `[sighs]` to
        direct emotion and delivery

        - Optional audio effects (Filter, Noise, Space, Distance) at no extra
        cost


        Need lower latency? See **Eleven v4 Turbo**
        (`elevenlabs/text-to-speech-v4-turbo`), the low-latency version of
        Eleven v4.


        ## Single speaker vs. dialogue


        Use **one** of the two forms:


        | Use case | Send |

        |---|---|

        | One speaker | `text` and `voice` |

        | Several speakers | `dialogue`: at least 1 segment, each with its own
        `text` and `voice` |


        When you send `dialogue`, the top-level `text` and `voice` are not
        needed. If both `text` and `dialogue` are sent, `dialogue` is used and
        `text` is ignored.



        ### Dialogue request example

        ```json

        {
          "model": "elevenlabs/text-to-speech-v4",
          "callBackUrl": "https://your-domain.com/api/callback",
          "input": {
            "dialogue": [
              {
                "text": "[excitedly] Hey Jessica! Have you tried Eleven v4 yet?",
                "voice": "TX3LPaxmHKxFdv7VOQHJ"
              },
              {
                "text": "[whispers] Just did. It can even whisper like this.",
                "voice": "cgSgspJ2msm6clMCkdW9"
              }
            ],
            "stability": 0.5,
            "similarity_boost": 0.75
          }
        }

        ```


        ## Query Task Status

        After submitting the task, you can check the progress of the task and
        obtain the generated results through the unified query endpoint: 

        <Card title="Get Task Details" icon="lucide-search"
        href="/market/common/get-task-detail">
         Learn how to check the task status and obtain the generated results 
        </Card> 


        ::: tip[]

        In the production environment, it is recommended to use the
        "callBackUrl" parameter to receive the automatic notification upon
        completion of the generation, rather than polling the status endpoint. 

        :::


        Related resources

        <CardGroup cols={2}>
          <Card title="Market Overview" icon="lucide-store" href="/market/quickstart"> View all available models </Card>
          <Card title="General API" icon="lucide-cog" href="/common-api/get-account-credits"> View account credits and usage </Card>
        </CardGroup>
      operationId: createTask_text_to_speech_v4
      tags:
        - docs/en/Market/Music Models/ElevenLabs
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
                    - elevenlabs/text-to-speech-v4
                  default: elevenlabs/text-to-speech-v4
                  description: >-
                    The model name used for generation. This endpoint must use
                    `elevenlabs/text-to-speech-v4`.
                callBackUrl:
                  type: string
                  format: uri
                  description: >-
                    Callback URL for task completion notifications. Optional
                    parameter. If provided, the system will send a POST request
                    to this URL when the task completes, whether it succeeds or
                    fails. If omitted, no callback notification will be sent.
                  example: https://your-domain.com/api/callback
                input:
                  type: object
                  additionalProperties: false
                  description: Input parameters for the generation task.
                  properties:
                    text:
                      type: string
                      description: >-
                        Text to convert to speech with a single voice.
                        **Required when `dialogue` is not provided.** Up to
                        10,000 characters. Ignored when `dialogue` is provided.


                        Supports inline audio tags to control delivery, for
                        example `[laughs]`, `[whispers]`, `[sighs]`,
                        `[excitedly]`. Tags count toward the length like normal
                        characters.
                      maxLength: 10000
                      example: >-
                        [warmly] Welcome to Kie.ai! [laughs] I can speak many
                        languages, whisper, sigh, and switch emotions naturally.
                    voice:
                      type: string
                      description: >-
                        Voice ID for `text`. **Required when `dialogue` is not
                        provided.**


                        Built-in voices (preview:
                        `https://static.aiquickdraw.com/elevenlabs/voice/<voice_id>.mp3`):
                        `pNInz6obpgDQGcFmaJgB` Adam; `Xb7hH8MSUJpSbSDYk0k2`
                        Alice; `pqHfZKP75CvOlQylNhV4` Bill;
                        `nPczCjzI2devNBz1zQrb` Brian; `N2lVS1w4EtoT3dr4eOWO`
                        Callum; `IKne3meq5aSn9XLyUdCD` Charlie;
                        `iP95p4xoKVk53GoZ742B` Chris; `onwK4e9ZLuTAKqWW03F9`
                        Daniel; `cjVigY5qzO86Huf0OWal` Eric;
                        `JBFqnCBsd6RMkjVDRZzb` George; `SOYHLrjzK2X1ezoPC6cr`
                        Harry; `cgSgspJ2msm6clMCkdW9` Jessica;
                        `FGY2WhTYpPnrIDTdsKH5` Laura; `TX3LPaxmHKxFdv7VOQHJ`
                        Liam; `pFZP5JQG7iQjIQuC4Bku` Lily;
                        `XrExE9yKIg1WjnnlVkGX` Matilda; `SAz9YHcvj6GT2YYXdXww`
                        River; `CwhRBWXzGAHq8TQ4Fs17` Roger;
                        `EXAVITQu4vr4xnSDxMaL` Sarah; `bIHbv24MWmeRgasZH58o`
                        Will. You can also pass the voice name from this list,
                        for example `Liam`.
                      example: TX3LPaxmHKxFdv7VOQHJ
                    dialogue:
                      type: array
                      items:
                        type: object
                        properties:
                          text:
                            type: string
                            description: >-
                              Text for this segment. The combined length of all
                              segments is up to 10,000 characters. Supports
                              audio tags such as `[laughs]`, `[whispers]`,
                              `[sighs]`; tags count toward the length like
                              normal characters.
                            maxLength: 10000
                            example: Hello! [laughs] Nice to meet you.
                          voice:
                            type: string
                            description: >-
                              Voice ID for this segment. Required. Uses the same
                              voice list as the top-level `voice`.
                            example: TX3LPaxmHKxFdv7VOQHJ
                        required:
                          - text
                          - voice
                      minItems: 1
                      description: >-
                        Multi-speaker dialogue, spoken in order; at least 1
                        segment. Each segment requires `text` and `voice`.


                        The combined `text` of all segments is up to 10,000
                        characters. When `dialogue` is provided, the top-level
                        `text` and `voice` are not needed; if both `text` and
                        `dialogue` are sent, `dialogue` is used and `text` is
                        ignored.
                    stability:
                      type: number
                      description: >-
                        Voice stability, from 0 to 1. Default 0.5.


                        - Lower than 0.5 (**Creative**): more expressive and
                        varied, but less consistent between generations

                        - Higher than 0.5 (**Robust**): steadier and more
                        consistent, but less emotional range
                      minimum: 0
                      maximum: 1
                      example: 0.5
                      default: 0.5
                    similarity_boost:
                      type: number
                      description: >-
                        How closely the output should match the original voice,
                        from 0 to 1. Default 0.75. Higher values stay closer to
                        the reference voice.
                      minimum: 0
                      maximum: 1
                      example: 0.75
                      default: 0.75
                    language_code:
                      type: string
                      enum:
                        - af
                        - am
                        - ar
                        - hy
                        - as
                        - ast
                        - az
                        - be
                        - bn
                        - bs
                        - bg
                        - my
                        - yue
                        - ca
                        - ceb
                        - ny
                        - hr
                        - cs
                        - da
                        - nl
                        - en
                        - et
                        - fil
                        - fi
                        - fr
                        - ff
                        - gl
                        - ka
                        - de
                        - el
                        - gu
                        - ha
                        - he
                        - hi
                        - hu
                        - is
                        - id
                        - ga
                        - it
                        - ja
                        - jv
                        - kam
                        - kn
                        - kk
                        - ky
                        - ko
                        - lo
                        - lv
                        - ln
                        - lt
                        - lg
                        - lb
                        - mk
                        - ms
                        - ml
                        - mt
                        - zh
                        - mi
                        - mr
                        - mn
                        - ne
                        - 'no'
                        - oc
                        - or
                        - ps
                        - fa
                        - pl
                        - pt
                        - pa
                        - ro
                        - ru
                        - sr
                        - sn
                        - sd
                        - sk
                        - sl
                        - so
                        - ckb
                        - es
                        - sw
                        - sv
                        - tg
                        - ta
                        - te
                        - th
                        - tr
                        - uk
                        - ur
                        - uz
                        - vi
                        - cy
                        - wo
                        - yo
                        - zu
                      description: >-
                        Language code used for pronunciation and text
                        normalization. **Omit this field for automatic
                        detection.** Set it explicitly when the text is short or
                        mixes languages and detection picks the wrong one.


                        Options: af = Afrikaans; am = Amharic; ar = Arabic; hy =
                        Armenian; as = Assamese; ast = Asturian; az =
                        Azerbaijani; be = Belarusian; bn = Bengali; bs =
                        Bosnian; bg = Bulgarian; my = Burmese; yue = Cantonese;
                        ca = Catalan; ceb = Cebuano; ny = Chichewa; hr =
                        Croatian; cs = Czech; da = Danish; nl = Dutch; en =
                        English; et = Estonian; fil = Filipino; fi = Finnish; fr
                        = French; ff = Fula (Pulaar); gl = Galician; ka =
                        Georgian; de = German; el = Greek; gu = Gujarati; ha =
                        Hausa; he = Hebrew; hi = Hindi; hu = Hungarian; is =
                        Icelandic; id = Indonesian; ga = Irish; it = Italian; ja
                        = Japanese; jv = Javanese; kam = Kamba; kn = Kannada; kk
                        = Kazakh; ky = Kirghiz; ko = Korean; lo = Lao; lv =
                        Latvian; ln = Lingala; lt = Lithuanian; lg = Luganda; lb
                        = Luxembourgish; mk = Macedonian; ms = Malay; ml =
                        Malayalam; mt = Maltese; zh = Mandarin Chinese; mi =
                        Maori; mr = Marathi; mn = Mongolian; ne = Nepali; no =
                        Norwegian; oc = Occitan; or = Odia; ps = Pashto; fa =
                        Persian; pl = Polish; pt = Portuguese; pa = Punjabi; ro
                        = Romanian; ru = Russian; sr = Serbian; sn = Shona; sd =
                        Sindhi; sk = Slovak; sl = Slovenian; so = Somali; ckb =
                        Sorani Kurdish; es = Spanish; sw = Swahili; sv =
                        Swedish; tg = Tajik; ta = Tamil; te = Telugu; th = Thai;
                        tr = Turkish; uk = Ukrainian; ur = Urdu; uz = Uzbek; vi
                        = Vietnamese; cy = Welsh; wo = Wolof; yo = Yoruba; zu =
                        Zulu
                    audio_effects:
                      type: object
                      properties:
                        filter_preset_id:
                          type: string
                          description: >-
                            Filter applied to the voice. `old_radio` old radio;
                            `robot` robot; `cheap_microphone` cheap microphone;
                            `phone` phone call; `low_quality_phone` poor-signal
                            phone; `bright_phone` brighter phone band.
                          enum:
                            - old_radio
                            - robot
                            - cheap_microphone
                            - phone
                            - low_quality_phone
                            - bright_phone
                        background_noise_id:
                          type: string
                          description: >-
                            Background noise looped under the voice.
                            `call_center` call center; `cafe` cafe; `city` city
                            street; `keyboard` keyboard typing.
                          enum:
                            - call_center
                            - cafe
                            - city
                            - keyboard
                        environment_id:
                          type: string
                          description: >-
                            Space (room reverb). `small_room` small room;
                            `big_room` big room; `hall` hall; `tunnel` tunnel;
                            `street` street; `valley` valley; `forest` forest.
                          enum:
                            - small_room
                            - big_room
                            - hall
                            - tunnel
                            - street
                            - valley
                            - forest
                        distance:
                          type: number
                          description: >-
                            Speaker distance from the microphone, from 0 to 1. 0
                            is close to the mic. Website presets: Near = 0.25,
                            Medium = 0.6, Far = 1.
                          minimum: 0
                          maximum: 1
                          default: 0
                        send_level:
                          type: number
                          description: >-
                            Advanced. Takes effect when `environment_id` is set:
                            how much of the voice is sent to the reverb, from 0
                            (reverb off) to 1 (all).
                          minimum: 0
                          maximum: 1
                          default: 1
                        pan:
                          type: number
                          description: >-
                            Advanced. Stereo position of the voice, from -1 (far
                            left) through 0 (center) to 1 (far right).
                          minimum: -1
                          maximum: 1
                          default: 0
                      description: >-
                        Optional audio effects, matching the Filter, Noise,
                        Space and Distance effects on the ElevenLabs website.
                        Each type can be used alone or combined, at no extra
                        cost. **Omit the whole object when you don't need
                        effects.** `distance`, `send_level` and `pan` must be
                        numbers.
            example:
              model: elevenlabs/text-to-speech-v4
              callBackUrl: https://your-domain.com/api/callback
              input:
                text: >-
                  Good morning! [laughs] This message is coming to you through
                  an old phone line.
                voice: TX3LPaxmHKxFdv7VOQHJ
                stability: 0.5
                similarity_boost: 0.75
                language_code: en
                audio_effects:
                  filter_preset_id: phone
                  environment_id: small_room
                  distance: 0.25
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
                title: response not with recordId
              example:
                code: 200
                msg: success
                data:
                  taskId: task_12345678
          headers: {}
          x-apidog-name: Success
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
                The system sends this callback when the audio task succeeds or
                fails.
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
                            200 indicates success; any other value indicates
                            failure (e.g., 501).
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
                                - elevenlabs/text-to-speech-v4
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
                                JSON string of the result. Present only when
                                state is success. After parsing, resultUrls
                                contains the URL of the generated audio file.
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
                            taskId: task_example_tts_webhook_001
                            model: elevenlabs/text-to-speech-v4
                            state: success
                            param: >-
                              {"input":"{\"inputs\":[{\"voice_id\":\"TX3LPaxmHKxFdv7VOQHJ\",\"text\":\"Hello,
                              this is a quick voice
                              test.\"}]}","model":"elevenlabs/text-to-speech-v4"}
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
                            taskId: task_example_tts_webhook_001
                            model: elevenlabs/text-to-speech-v4
                            state: fail
                            param: >-
                              {"input":"{\"inputs\":[{\"voice_id\":\"TX3LPaxmHKxFdv7VOQHJ\",\"text\":\"Hello,
                              this is a quick voice
                              test.\"}]}","model":"elevenlabs/text-to-speech-v4"}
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
      x-apidog-folder: docs/en/Market/Music Models/ElevenLabs
      x-apidog-status: released
      x-run-in-apidog: https://app.apidog.com/web/project/1184766/apis/api-47859842-run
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
