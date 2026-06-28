<script setup lang="ts">
import { ref, computed } from 'vue'
import type { Banco } from '../types/index'
import { calcularRanking } from '../domain/calculo'

const bancos = ref<Banco[]>([
  { id: 1, nombre: 'Banco Nacion', tnaPorcentaje: 0 },
  { id: 2, nombre: 'Banco Provincia', tnaPorcentaje: 0 },
  { id: 3, nombre: 'Banco Hipotecario', tnaPorcentaje: 0 },
])
const monto = ref<number>(850000)

const bloqueardecimales = (event: KeyboardEvent) => {
  const key = event.key
  const permitidas = ['ArrowLeft', 'ArrowRight', 'Delete', 'Backspace', 'Tab']
  const numeros = /^[0-9]$/
  if (!numeros.test(key) && !permitidas.includes(key)) {
    event.preventDefault()
  }
}

const modalidades = computed(() => [
  { titulo: 'Anual', detalle: 'sin reinversión', resultados: calcularRanking(bancos.value, monto.value, 1) },
  { titulo: 'Trimestral', detalle: 'reinvirtiendo cada 3 meses', resultados: calcularRanking(bancos.value, monto.value, 4) },
  { titulo: 'Mensual', detalle: 'reinvirtiendo cada mes', resultados: calcularRanking(bancos.value, monto.value, 12) },
])

const formato = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
  maximumFractionDigits: 2,
})
const pesos = (valor: number) => formato.format(valor)
</script>

<template>
  <div class="app">
    <header class="hero">
      <h1>Comparador de Plazos Fijos</h1>
      <p class="subtitulo">Compará el rendimiento de cada banco según la modalidad de inversión</p>
    </header>

    <section class="panel">
      <div class="panel-head">
        <h2>Configuración</h2>
      </div>

      <div class="config-grid">
        <div class="campo">
          <span class="campo-label">Monto a invertir</span>
          <div class="input-money">
            <span class="prefix">$</span>
            <input
              v-model.number="monto"
              type="number"
              placeholder="0"
              @keydown="bloqueardecimales"
            />
          </div>
        </div>

        <div v-for="b in bancos" :key="b.id" class="campo">
          <span class="campo-label">{{ b.nombre }} TNA</span>
          <div class="input-money">
            <input
              v-model.number="b.tnaPorcentaje"
              type="number"
              placeholder="0"
            />
            <span class="suffix">% TNA</span>
          </div>
        </div>
      </div>
    </section>

    <section
      v-for="m in modalidades"
      :key="m.titulo"
      class="panel"
    >
      <div class="panel-head">
        <h2>{{ m.titulo }}</h2>
        <span class="badge">{{ m.detalle }}</span>
      </div>

      <table>
        <thead>
          <tr>
            <th class="col-pos">#</th>
            <th>Banco</th>
            <th class="num">Capital inicial</th>
            <th class="num">Interés ganado</th>
            <th class="num">Capital final</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(r, i) in m.resultados"
            :key="r.banco.id"
            :class="{ ganador: i === 0 }"
          >
            <td class="col-pos">
              <span v-if="i === 0" class="medalla">🏆</span>
              <span v-else>{{ i + 1 }}</span>
            </td>
            <td class="nombre">{{ r.banco.nombre }}</td>
            <td class="num">{{ pesos(r.capitalInicial) }}</td>
            <td class="num interes">+{{ pesos(r.interesGanado) }}</td>
            <td class="num total">{{ pesos(r.capitalFinal) }}</td>
          </tr>
        </tbody>
      </table>
    </section>
  </div>
</template>

<style scoped>
.app {
  --verde: #18b85f;
  --verde-oscuro: #109b4d;
  --verde-titulo: #14c061;
  --verde-claro: #e8f7ee;
  --verde-borde: #c4e8d2;
  --texto: #1f2933;
  --texto-suave: #6b7785;

  max-width: 820px;
  margin: 0 auto;
  padding: 40px 24px 64px;
  text-align: left;
  color: var(--texto);
  font-family: system-ui, 'Segoe UI', Roboto, sans-serif;
}

/* ---- Encabezado ---- */
.hero {
  text-align: center;
  margin-bottom: 32px;
}

h1 {
  font-size: 36px;
  font-weight: 800;
  color: var(--verde-titulo);
  letter-spacing: -0.5px;
  margin: 0 0 8px;
}

.subtitulo {
  color: var(--texto-suave);
  font-size: 16px;
  margin: 0;
}

/* ---- Paneles ---- */
.panel {
  background: #ffffff;
  border: 1px solid var(--verde-borde);
  border-radius: 14px;
  padding: 24px;
  margin-bottom: 24px;
  box-shadow: 0 2px 10px rgba(27, 156, 84, 0.06);
}

.panel-head {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
}

h2 {
  font-size: 20px;
  font-weight: 600;
  color: var(--verde-oscuro);
  margin: 0;
}

.badge {
  font-size: 13px;
  color: var(--verde-oscuro);
  background: var(--verde-claro);
  border: 1px solid var(--verde-borde);
  padding: 3px 10px;
  border-radius: 999px;
}

/* ---- Formulario ---- */
.config-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.campo {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.campo-label {
  font-size: 13px;
  font-weight: 600;
  color: var(--texto-suave);
}

.input-money {
  display: flex;
  align-items: center;
  border: 1px solid var(--verde-borde);
  border-radius: 8px;
  background: #fff;
  overflow: hidden;
  transition: border-color 0.15s, box-shadow 0.15s;
}

.input-money:focus-within {
  border-color: var(--verde);
  box-shadow: 0 0 0 3px rgba(27, 156, 84, 0.15);
}

.input-money .prefix,
.input-money .suffix {
  padding: 0 10px;
  font-size: 14px;
  color: var(--texto-suave);
  background: var(--verde-claro);
  align-self: stretch;
  display: flex;
  align-items: center;
}

.input-money input {
  flex: 1;
  border: none;
  outline: none;
  padding: 10px 12px;
  font-size: 15px;
  color: var(--texto);
  background: transparent;
  width: 100%;
  min-width: 0;
}

/* ---- Tablas ---- */
table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
}

thead th {
  text-align: left;
  font-weight: 600;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.4px;
  color: var(--texto-suave);
  padding: 8px 12px;
  border-bottom: 2px solid var(--verde-borde);
}

tbody td {
  padding: 12px;
  border-bottom: 1px solid #eef2f0;
}

tbody tr:last-child td {
  border-bottom: none;
}

.num {
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.col-pos {
  width: 40px;
  text-align: center;
}

.nombre {
  font-weight: 600;
}

.interes {
  color: var(--verde);
  font-weight: 600;
}

.total {
  font-weight: 700;
  color: var(--texto);
}

/* Fila ganadora */
tr.ganador {
  background: var(--verde-claro);
}

tr.ganador td {
  border-bottom-color: var(--verde-borde);
}

.medalla {
  font-size: 18px;
}

@media (max-width: 640px) {
  .config-grid {
    grid-template-columns: 1fr;
  }

  table {
    font-size: 13px;
  }

  tbody td,
  thead th {
    padding: 8px;
  }
}
</style>
