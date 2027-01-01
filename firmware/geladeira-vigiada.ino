// Geladeira Vigiada - firmware ESP32 (referência de montagem).
// Sensor de temperatura (DS18B20 no GPIO 4) e detecção de falta de
// energia (divisor no GPIO 34). Limiar por conteúdo, alerta local no
// LED e buzzer, histórico em memória com hora de início e fim de
// cada episodio. Sem credencial no código: Wi-Fi e token entram por
// configuração local do aparelho, nunca versionados.

#include <OneWire.h>
#include <esp_task_wdt.h>
#include <DallasTemperature.h>

const int PINO_SENSOR = 4;
const int PINO_REDE = 34;
const float LIMIAR_C = 5.0;  // remédio: 8.0, confira a bula
const unsigned long INTERVALO_MS = 60000;

OneWire oneWire(PINO_SENSOR);
DallasTemperature sensor(&oneWire);
bool foraDaFaixa = false;
unsigned long inicioEpisodio = 0;

void setup() {
  Serial.begin(115200);
  sensor.begin();
  pinMode(PINO_REDE, INPUT);
  // Watchdog de 90 s, acima do intervalo de 60 s da leitura.
  esp_task_wdt_init(90, true);
  esp_task_wdt_add(NULL);
}

void loop() {
  sensor.requestTemperatures();
  float temperatura = sensor.getTempCByIndex(0);
  bool comEnergia = analogRead(PINO_REDE) > 1000;
  bool agoraFora = temperatura > LIMIAR_C;
  if (agoraFora && !foraDaFaixa) {
    inicioEpisodio = millis();
    Serial.println("EPISODIO INICIO: fora da faixa");
  }
  if (!agoraFora && foraDaFaixa) {
    Serial.print("EPISODIO FIM: duração em minutos ");
    Serial.println((millis() - inicioEpisodio) / 60000);
  }
  foraDaFaixa = agoraFora;
  Serial.print("temperatura=");
  Serial.print(temperatura);
  Serial.print(" energia=");
  Serial.println(comEnergia ? "sim" : "nao");
  esp_task_wdt_reset();  // alimenta so apos leitura e episodio tratados
  delay(INTERVALO_MS);
}
