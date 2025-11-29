import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react';
import useUtmNavigator from '../hooks/useUtmNavigator';
import { usePixelTracking } from '../hooks/usePixelTracking';

interface Question {
  id: number;
  question: string;
  options: string[];
}

const questions: Question[] = [
  {
    id: 1,
    question: "Qual é a importância da estabilidade profissional para você?",
    options: [
      "Muito importante - é uma prioridade na minha vida",
      "Importante - faz parte dos meus objetivos",
      "Pouco importante - não é uma prioridade"
    ]
  },
  {
    id: 2,
    question: "Como você lida com situações de pressão no trabalho?",
    options: [
      "Mantenho a calma e foco nas soluções",
      "Fico um pouco nervoso, mas consigo me adaptar",
      "Tenho dificuldade para lidar com pressão"
    ]
  },
  {
    id: 3,
    question: "Qual sua experiência com trabalho em equipe?",
    options: [
      "Tenho muita facilidade e gosto de colaborar",
      "Consigo trabalhar bem em equipe quando necessário",
      "Prefiro trabalhar individualmente"
    ]
  },
  {
    id: 4,
    question: "Como você se relaciona com horários e prazos?",
    options: [
      "Sou muito pontual e organizado com prazos",
      "Geralmente cumpro os prazos estabelecidos",
      "Às vezes tenho dificuldade com pontualidade"
    ]
  },
  {
    id: 5,
    question: "Qual sua motivação para trabalhar na área da educação?",
    options: [
      "Tenho paixão por contribuir com a educação",
      "Vejo como uma boa oportunidade profissional",
      "É uma área que me interessa moderadamente"
    ]
  }
];

const BehavioralQuiz: React.FC = () => {
  usePixelTracking();
  
  const navigate = useUtmNavigator();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showCompletion, setShowCompletion] = useState(false);

  const handleOptionSelect = (optionIndex: number) => {
    setSelectedOption(optionIndex);
    setAnswers(prev => ({
      ...prev,
      [currentQuestion]: optionIndex
    }));
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setSelectedOption(answers[currentQuestion + 1] ?? null);
    } else {
      // Quiz finalizado, mostrar página de conclusão
      setShowCompletion(true);
    }
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
      setSelectedOption(answers[currentQuestion - 1] ?? null);
    } else {
      navigate('/');
    }
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const isLastQuestion = currentQuestion === questions.length - 1;

  if (showCompletion) {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm border-b">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/Gov.br_logo.svg/1200px-Gov.br_logo.svg.png" 
                alt="gov.br logo" 
                className="h-6 md:h-7"
              />
              <div className="text-sm text-gray-600">
                Programa Agente Escola - Avaliação Comportamental
              </div>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-8">
          <div className="max-w-3xl mx-auto">
            <div className="rounded-lg border bg-white shadow-lg">
              <div className="flex flex-col space-y-1.5 p-6 text-center bg-[#1351B4] text-white">
                <h3 className="font-semibold tracking-tight text-2xl">Avaliação Comportamental Concluída</h3>
                <p className="text-blue-100 mt-2">Resultado da sua avaliação profissional</p>
              </div>

              <div className="p-8">
                <div className="bg-orange-50 border-orange-200 border rounded-lg p-6 mb-6">
                  <div className="text-center mb-4">
                    <div className="text-orange-600 font-bold text-lg mb-2">POTENCIAL DE CRESCIMENTO</div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-3">Perfil com Potencial</h3>
                    <p className="text-gray-700 leading-relaxed">
                      Você demonstra interesse na oportunidade. O Programa Agente Escola do Futuro pode ser uma excelente chance para desenvolver suas habilidades e construir uma carreira sólida na educação pública.
                    </p>
                  </div>
                </div>

                <div className="bg-white border border-[#1351B4] rounded-lg p-6 mb-6">
                  <h4 className="font-semibold text-[#1351B4] mb-4 text-center">
                    Por que seu perfil é adequado para este programa:
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div className="flex items-start">
                      <span className="text-green-500 mr-2">✓</span>
                      <span>Demonstra interesse em estabilidade profissional</span>
                    </div>
                    <div className="flex items-start">
                      <span className="text-green-500 mr-2">✓</span>
                      <span>Valoriza oportunidades de crescimento</span>
                    </div>
                    <div className="flex items-start">
                      <span className="text-green-500 mr-2">✓</span>
                      <span>Tem afinidade com a área da educação</span>
                    </div>
                    <div className="flex items-start">
                      <span className="text-green-500 mr-2">✓</span>
                      <span>Mostra comprometimento profissional</span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-200 my-6"></div>

                <div className="text-center">
                  <h4 className="text-lg font-semibold text-gray-800 mb-4">
                    Próximo Passo: Complete sua Inscrição
                  </h4>
                  <p className="text-gray-600 mb-6">
                    Com base no seu perfil comportamental, você está apto para prosseguir com a inscrição no Programa Agente Escola do Futuro.
                  </p>
                  <button
                    onClick={() => navigate('/inscricao')}
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md transition-colors h-10 bg-[#1351B4] hover:bg-[#0C3D99] text-white px-8 py-3 text-lg font-medium"
                  >
                    <CheckCircle size={20} />
                    Prosseguir com a Inscrição
                  </button>
                  <p className="text-sm text-gray-500 mt-4">
                    Sua avaliação comportamental foi salva e será considerada no processo.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/Gov.br_logo.svg/1200px-Gov.br_logo.svg.png" 
              alt="gov.br logo" 
              className="h-6 md:h-7"
            />
            <div className="text-sm text-gray-600">
              Programa Agente Escola - Avaliação Comportamental
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          <div className="rounded-lg border bg-white shadow-lg">
            <div className="flex flex-col space-y-1.5 p-6 text-center bg-[#1351B4] text-white">
              <h3 className="font-semibold tracking-tight text-2xl">Avaliação Comportamental</h3>
              <p className="text-blue-100 mt-2">
                Avaliação do perfil profissional para o Programa Agente Escola do Futuro
              </p>
            </div>

            <div className="p-8">
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-600">
                    Pergunta {currentQuestion + 1} de {questions.length}
                  </span>
                  <span className="text-sm font-medium text-[#1351B4]">
                    {Math.round(progress)}% concluído
                  </span>
                </div>
                <div className="relative w-full overflow-hidden rounded-full bg-gray-200 h-2">
                  <div 
                    className="h-full bg-[#1351B4] transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              <div className="mb-8">
                <h3 className="text-xl font-semibold text-gray-800 mb-6 leading-relaxed">
                  {questions[currentQuestion].question}
                </h3>
                <div className="space-y-3">
                  {questions[currentQuestion].options.map((option, index) => (
                    <div
                      key={index}
                      onClick={() => handleOptionSelect(index)}
                      className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                        selectedOption === index
                          ? 'border-[#1351B4] bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center">
                        <div 
                          className={`w-4 h-4 rounded-full border-2 mr-3 ${
                            selectedOption === index
                              ? 'border-[#1351B4] bg-[#1351B4]'
                              : 'border-gray-300'
                          }`}
                        >
                          {selectedOption === index && (
                            <div className="w-full h-full rounded-full bg-white scale-50" />
                          )}
                        </div>
                        <span className="text-gray-700 flex-1">{option}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-between items-center">
                <button
                  onClick={handleBack}
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors border bg-white hover:bg-gray-50 h-10 px-4 py-2 border-gray-300"
                >
                  <ArrowLeft size={16} />
                  {currentQuestion === 0 ? 'Voltar ao Início' : 'Pergunta Anterior'}
                </button>
                
                <button
                  onClick={handleNext}
                  disabled={selectedOption === null}
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors h-10 py-2 bg-[#1351B4] hover:bg-[#0C3D99] text-white px-6 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLastQuestion ? 'Concluir Avaliação' : 'Próxima Pergunta'}
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Esta avaliação ajuda a identificar a compatibilidade do seu perfil com as exigências do programa.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BehavioralQuiz;