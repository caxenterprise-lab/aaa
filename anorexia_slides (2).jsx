import { Brain, Wifi, Users, Sparkles, Star } from "lucide-react";
import { motion } from "framer-motion";

export default function Presentation() {
  return (
    <div className="w-full h-full p-10 bg-gradient-to-br from-indigo-100 via-white to-purple-100">
      <div className="grid grid-cols-1 gap-8">

        {/* Slide Capa */}
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }} className="bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 shadow-2xl rounded-3xl p-16 text-center text-white">
          <h1 className="text-5xl font-extrabold mb-6">Anorexia Nervosa</h1>
          <p className="text-xl mb-4">Uma Abordagem Interdisciplinar</p>
          <p className="text-lg italic">Corpo · Mente · Cultura · Espiritualidade</p>
        </motion.div>

        {/* Slide 1 */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="bg-white shadow-2xl rounded-2xl p-8 border-l-8 border-indigo-400">
          <h1 className="text-4xl font-extrabold mb-4 text-indigo-700">Anorexia Nervosa: Corpo, Mente e Cultura</h1>
          <p className="text-lg text-gray-700">Caso Clínico: Camila, 16 anos</p>
        </motion.div>

        {/* Slide 2 */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="bg-white shadow-2xl rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-3 flex items-center gap-2 text-indigo-600"><Sparkles className="w-6 h-6"/> Introdução</h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li>Anorexia = transtorno multifatorial e letal.</li>
            <li>Envolve corpo, mente, cultura e espiritualidade.</li>
            <li>Objetivo: abordagem integrada que supere reducionismos.</li>
          </ul>
        </motion.div>

        {/* Slide 3 */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="bg-white shadow-2xl rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-3 flex items-center gap-2 text-pink-600"><Wifi className="w-6 h-6"/> Dimensão Empírica</h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li>Redes sociais reforçam padrões inatingíveis.</li>
            <li>Comunidades pró-ana/mia → risco elevado.</li>
            <li>Educação digital em saúde é essencial.</li>
          </ul>
        </motion.div>

        {/* Slide 4 */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }} className="bg-white shadow-2xl rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-3 text-blue-700">Dimensão Científica</h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li>Internação imediata = estabilização clínica.</li>
            <li>CBT-E → padrão-ouro no tratamento.</li>
            <li>Modelo Maudsley → inclusão familiar.</li>
          </ul>
        </motion.div>

        {/* Slide 5 */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }} className="bg-white shadow-2xl rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-3 text-emerald-700">Dimensão Religiosa</h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li>Espiritualidade pode ser fator protetor.</li>
            <li>Não substitui a clínica.</li>
            <li>Necessário diálogo respeitoso com a família.</li>
          </ul>
        </motion.div>

        {/* Slide 6 */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.5 }} className="bg-white shadow-2xl rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-3 text-purple-700">Dimensão Filosófica</h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li>O corpo como território simbólico (Foucault).</li>
            <li>Pressões sociais → vigilância e disciplina estética.</li>
            <li>Ressignificação: corpo como liberdade existencial.</li>
          </ul>
        </motion.div>

        {/* Slide 7 */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.6 }} className="bg-white shadow-2xl rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-3 text-indigo-700">Proposta Terapêutica Integrada</h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li><b>Corpo:</b> estabilização clínica + nutrição.</li>
            <li><b>Mente:</b> psicoterapia intensiva (CBT-E).</li>
            <li><b>Cultura:</b> debates sobre redes sociais e identidade corporal.</li>
            <li><b>Espiritualidade:</b> integração respeitosa da fé familiar.</li>
          </ul>
        </motion.div>

        {/* Slide 8 */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.7 }} className="bg-white shadow-2xl rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-3 text-indigo-900">Conclusão</h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li>Anorexia = fenômeno biopsicossocial e cultural.</li>
            <li>Abordagem holística → maior adesão e prognóstico.</li>
            <li>Cuidado humano = corpo + mente + cultura + fé.</li>
          </ul>
        </motion.div>

        {/* Slide 9 */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.8 }} className="bg-white shadow-2xl rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-3 text-gray-800">Referências</h2>
          <ul className="list-disc pl-6 space-y-1 text-sm text-gray-700">
            <li>APA, 2023 – DSM-5-TR</li>
            <li>OMS, 2022 – ICD-11</li>
            <li>Fairburn, 2019 – CBT-E</li>
            <li>Lock & Le Grange, 2015 – Family-Based Therapy</li>
            <li>Holland & Tiggemann, 2021 – Redes sociais e transtornos</li>
            <li>Exline & Rose, 2013 – Espiritualidade e saúde mental</li>
            <li>Foucault, 1979 – Corpo e disciplina</li>
          </ul>
        </motion.div>

        {/* Slide Extra 10 - Neurociência */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.9 }} className="bg-white shadow-2xl rounded-2xl p-8 border-l-8 border-pink-400">
          <h2 className="text-2xl font-bold mb-3 flex items-center gap-2 text-pink-600"><Brain className="w-6 h-6"/> Neurociência e Epigenética</h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li>Alterações no circuito de recompensa cerebral (estriado ventral).</li>
            <li>Epigenética: experiências ambientais modulam genes ligados ao estresse.</li>
            <li>Explica vulnerabilidade adolescente para anorexia.</li>
          </ul>
        </motion.div>

        {/* Slide Extra 11 - Algoritmos */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 1 }} className="bg-white shadow-2xl rounded-2xl p-8 border-l-8 border-blue-400">
          <h2 className="text-2xl font-bold mb-3 flex items-center gap-2 text-blue-600"><Users className="w-6 h-6"/> Algoritmos e Cultura Digital</h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li>Plataformas digitais amplificam conteúdos pró-ana/mia.</li>
            <li>Algoritmos → criam câmaras de eco estéticas.</li>
            <li>Regulação e educação midiática são urgentes.</li>
          </ul>
        </motion.div>

        {/* Slide Final */}
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 1.1 }} className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 shadow-2xl rounded-3xl p-16 text-center text-white">
          <h2 className="text-4xl font-extrabold mb-6 flex justify-center items-center gap-2"><Star className="w-8 h-8"/> Obrigado pela Atenção <Star className="w-8 h-8"/></h2>
          <p className="text-lg">Apresentado por: <b>Lucas</b></p>
          <p className="italic">"Cuidar é integrar ciência, cultura e humanidade."</p>
        </motion.div>

      </div>
    </div>
  );
}
