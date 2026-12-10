# elevenlabs/text-to-speech-turbo-2-5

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
      summary: elevenlabs/text-to-speech-turbo-2-5
      deprecated: false
      description: >-
        Content generation using elevenlabs/text-to-speech-turbo-2-5


        ## Query Task Status


        After submitting a task, use the unified query endpoint to check
        progress and retrieve results:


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


        <CardGroup cols={3}>
          <Card title="Market Overview" icon="lucide-store" href="/market/quickstart">
            Explore all available models
          </Card>
          <Card title="File Upload API" icon="lucide-cog" href="/file-upload-api/quickstart">
            Learn how to upload and manage files
          </Card>
          <Card title="Common API" icon="lucide-webhook" href="/common-api/get-account-credits">
            Check credits and account usage
          </Card>
        </CardGroup>
      operationId: elevenlabs-text-to-speech-turbo-2-5
      tags:
        - docs/en/Market/Music Models/ElevenLabs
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
                    - elevenlabs/text-to-speech-turbo-2-5
                  default: elevenlabs/text-to-speech-turbo-2-5
                  description: >-
                    The model name to use for generation. Required field.


                    - Must be `elevenlabs/text-to-speech-turbo-2-5` for this
                    endpoint
                  examples:
                    - elevenlabs/text-to-speech-turbo-2-5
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
                  description: Input parameters for the generation task
                  properties:
                    text:
                      description: >-
                        The text to convert to speech (Max length: 5000
                        characters)
                      type: string
                      maxLength: 5000
                      examples:
                        - >-
                          Unlock powerful API with Kie.ai! Affordable, scalable
                          API integration, free trial playground, and secure,
                          reliable performance.
                    voice:
                      type: string
                      description: >-
                        Voice ID from the list below. You can preview a voice by
                        opening
                        https://static.aiquickdraw.com/elevenlabs/voice/<voice_id>.mp3
                        in your browser (replace <voice_id> with the actual
                        voice ID). For example:
                        https://static.aiquickdraw.com/elevenlabs/voice/N2lVS1w4EtoT3dr4eOWO.mp3


                        Available voices:


                        pNInz6obpgDQGcFmaJgB - Adam - Dominant, Firm

                        Xb7hH8MSUJpSbSDYk0k2 - Alice - Clear, Engaging Educator

                        pqHfZKP75CvOlQylNhV4 - Bill - Wise, Mature, Balanced

                        nPczCjzI2devNBz1zQrb - Brian - Deep, Resonant and
                        Comforting

                        N2lVS1w4EtoT3dr4eOWO - Callum - Husky Trickster

                        IKne3meq5aSn9XLyUdCD - Charlie - Deep, Confident,
                        Energetic

                        iP95p4xoKVk53GoZ742B - Chris - Charming, Down-to-Earth

                        onwK4e9ZLuTAKqWW03F9 - Daniel - Steady Broadcaster

                        cjVigY5qzO86Huf0OWal - Eric - Smooth, Trustworthy

                        JBFqnCBsd6RMkjVDRZzb - George - Warm, Captivating
                        Storyteller

                        SOYHLrjzK2X1ezoPC6cr - Harry - Fierce Warrior

                        cgSgspJ2msm6clMCkdW9 - Jessica - Playful, Bright, Warm

                        FGY2WhTYpPnrIDTdsKH5 - Laura - Enthusiast, Quirky
                        Attitude

                        TX3LPaxmHKxFdv7VOQHJ - Liam - Energetic, Social Media
                        Creator

                        pFZP5JQG7iQjIQuC4Bku - Lily - Velvety Actress

                        XrExE9yKIg1WjnnlVkGX - Matilda - Knowledgable,
                        Professional

                        SAz9YHcvj6GT2YYXdXww - River - Relaxed, Neutral,
                        Informative

                        CwhRBWXzGAHq8TQ4Fs17 - Roger - Laid-Back, Casual,
                        Resonant

                        EXAVITQu4vr4xnSDxMaL - Sarah - Mature, Reassuring,
                        Confident

                        bIHbv24MWmeRgasZH58o - Will - Relaxed Optimist
                      enum:
                        - pNInz6obpgDQGcFmaJgB
                        - Xb7hH8MSUJpSbSDYk0k2
                        - pqHfZKP75CvOlQylNhV4
                        - nPczCjzI2devNBz1zQrb
                        - N2lVS1w4EtoT3dr4eOWO
                        - IKne3meq5aSn9XLyUdCD
                        - iP95p4xoKVk53GoZ742B
                        - onwK4e9ZLuTAKqWW03F9
                        - cjVigY5qzO86Huf0OWal
                        - JBFqnCBsd6RMkjVDRZzb
                        - SOYHLrjzK2X1ezoPC6cr
                        - cgSgspJ2msm6clMCkdW9
                        - FGY2WhTYpPnrIDTdsKH5
                        - TX3LPaxmHKxFdv7VOQHJ
                        - pFZP5JQG7iQjIQuC4Bku
                        - XrExE9yKIg1WjnnlVkGX
                        - SAz9YHcvj6GT2YYXdXww
                        - CwhRBWXzGAHq8TQ4Fs17
                        - EXAVITQu4vr4xnSDxMaL
                        - bIHbv24MWmeRgasZH58o
                      x-apidog-enum:
                        - value: pNInz6obpgDQGcFmaJgB
                          name: Adam - Dominant, Firm
                          description: ''
                        - value: Xb7hH8MSUJpSbSDYk0k2
                          name: Alice - Clear, Engaging Educator
                          description: ''
                        - value: pqHfZKP75CvOlQylNhV4
                          name: Bill - Wise, Mature, Balanced
                          description: ''
                        - value: nPczCjzI2devNBz1zQrb
                          name: Brian - Deep, Resonant and Comforting
                          description: ''
                        - value: N2lVS1w4EtoT3dr4eOWO
                          name: Callum - Husky Trickster
                          description: ''
                        - value: IKne3meq5aSn9XLyUdCD
                          name: Charlie - Deep, Confident, Energetic
                          description: ''
                        - value: iP95p4xoKVk53GoZ742B
                          name: Chris - Charming, Down-to-Earth
                          description: ''
                        - value: onwK4e9ZLuTAKqWW03F9
                          name: Daniel - Steady Broadcaster
                          description: ''
                        - value: cjVigY5qzO86Huf0OWal
                          name: Eric - Smooth, Trustworthy
                          description: ''
                        - value: JBFqnCBsd6RMkjVDRZzb
                          name: George - Warm, Captivating Storyteller
                          description: ''
                        - value: SOYHLrjzK2X1ezoPC6cr
                          name: Harry - Fierce Warrior
                          description: ''
                        - value: cgSgspJ2msm6clMCkdW9
                          name: Jessica - Playful, Bright, Warm
                          description: ''
                        - value: FGY2WhTYpPnrIDTdsKH5
                          name: Laura - Enthusiast, Quirky Attitude
                          description: ''
                        - value: TX3LPaxmHKxFdv7VOQHJ
                          name: Liam - Energetic, Social Media Creator
                          description: ''
                        - value: pFZP5JQG7iQjIQuC4Bku
                          name: Lily - Velvety Actress
                          description: ''
                        - value: XrExE9yKIg1WjnnlVkGX
                          name: Matilda - Knowledgable, Professional
                          description: ''
                        - value: SAz9YHcvj6GT2YYXdXww
                          name: River - Relaxed, Neutral, Informative
                          description: ''
                        - value: CwhRBWXzGAHq8TQ4Fs17
                          name: Roger - Laid-Back, Casual, Resonant
                          description: ''
                        - value: EXAVITQu4vr4xnSDxMaL
                          name: Sarah - Mature, Reassuring, Confident
                          description: ''
                        - value: bIHbv24MWmeRgasZH58o
                          name: Will - Relaxed Optimist
                          description: ''
                      examples:
                        - EXAVITQu4vr4xnSDxMaL
                    stability:
                      description: 'Voice stability (0-1) (Min: 0, Max: 1, Step: 0.01)'
                      type: number
                      minimum: 0
                      maximum: 1
                      default: 0.5
                      examples:
                        - 0.5
                    similarity_boost:
                      description: 'Similarity boost (0-1) (Min: 0, Max: 1, Step: 0.01)'
                      type: number
                      minimum: 0
                      maximum: 1
                      default: 0.75
                      examples:
                        - 0.75
                    style:
                      description: 'Style exaggeration (0-1) (Min: 0, Max: 1, Step: 0.01)'
                      type: number
                      minimum: 0
                      maximum: 1
                      default: 0
                      examples:
                        - 0
                    speed:
                      description: >-
                        Speech speed (0.7-1.2). Values below 1.0 slow down the
                        speech, above 1.0 speed it up. Extreme values may affect
                        quality. (Min: 0.7, Max: 1.2, Step: 0.01)
                      type: number
                      minimum: 0.7
                      maximum: 1.2
                      default: 1
                      examples:
                        - 1
                    language_code:
                      description: >-
                        Language code (ISO 639-1) used to enforce a language for
                        the model. (Max length: 500 characters)
                      type: string
                      maxLength: 500
                      examples:
                        - ''
                  required:
                    - text
                    - voice
                  x-apidog-orders:
                    - text
                    - voice
                    - stability
                    - similarity_boost
                    - style
                    - speed
                    - language_code
                  x-apidog-ignore-properties: []
              x-apidog-orders:
                - model
                - callBackUrl
                - input
              x-apidog-ignore-properties: []
            example:
              model: elevenlabs/text-to-speech-turbo-2-5
              callBackUrl: https://your-domain.com/api/callback
              input:
                text: >-
                  Unlock powerful API with Kie.ai! Affordable, scalable API
                  integration, free trial playground, and secure, reliable
                  performance.
                voice: EXAVITQu4vr4xnSDxMaL
                stability: 0.5
                similarity_boost: 0.75
                style: 0
                speed: 1
                language_code: ''
      responses:
        '200':
          description: Request successful
          content:
            application/json:
              schema:
                allOf:
                  - type: object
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
                          Status code of the request. The HTTP status is 200
                          even when the request fails, so always check this
                          field: 200 means success; any other value means the
                          request failed and msg describes the reason. Common
                          values: 401 invalid or missing API key; 402
                          insufficient credits; 429 rate limit exceeded; 422 or
                          500 the request could not be processed (read msg and
                          check your parameters before retrying).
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
                              Task ID, can be used with Get Task Details
                              endpoint to query task status
                          recordId:
                            type: string
                            description: Record ID, can be used to get the record details
                        x-apidog-orders:
                          - taskId
                          - recordId
                        x-apidog-ignore-properties: []
                    x-apidog-refs:
                      01KFWZ8ZJ950KAQSB5XH73N7WA:
                        $ref: '#/components/schemas/ApiResponseWithRecordId'
                    x-apidog-orders:
                      - 01KFWZ8ZJ950KAQSB5XH73N7WA
                    required:
                      - data
                    x-apidog-ignore-properties:
                      - code
                      - msg
                      - data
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
        musicTaskCompleted:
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
                                - elevenlabs/text-to-speech-turbo-2-5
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
                                JSON string containing resultUrls and
                                resultObject when successful. Present only when
                                state is success.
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
                            taskId: task_example_music_webhook_001
                            model: elevenlabs/text-to-speech-turbo-2-5
                            state: success
                            param: >-
                              {"input":"{\"text\":\"Unlock powerful API with
                              Kie.ai! Affordable, scalable API integration, free
                              trial playground, and secure, reliable
                              pe...\",\"voice\":\"EXAVITQu4vr4xnSDxMaL\",\"stability\":0.5,\"similarity_boost\":0.75,\"style\":0,\"speed\":1,\"language_code\":\"\"}","callBackUrl":"https://example.com/callback","model":"elevenlabs/text-to-speech-turbo-2-5"}
                            resultJson: >-
                              {"resultUrls":["https://example.com/generated-audio.mp3"],"resultObject":null}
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
                            taskId: task_example_music_webhook_001
                            model: elevenlabs/text-to-speech-turbo-2-5
                            state: fail
                            param: >-
                              {"input":"{\"text\":\"Unlock powerful API with
                              Kie.ai! Affordable, scalable API integration, free
                              trial playground, and secure, reliable
                              pe...\",\"voice\":\"EXAVITQu4vr4xnSDxMaL\",\"stability\":0.5,\"similarity_boost\":0.75,\"style\":0,\"speed\":1,\"language_code\":\"\"}","callBackUrl":"https://example.com/callback","model":"elevenlabs/text-to-speech-turbo-2-5"}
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
      x-run-in-apidog: https://app.apidog.com/web/project/1184766/apis/api-28506432-run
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
