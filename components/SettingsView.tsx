import React, { useState, useRef } from 'react';
import { Upload, FileText, Check, AlertCircle, Download, Database } from 'lucide-react';

const SettingsView: React.FC = () => {
  const [dragActive, setDragActive] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');
  const [fileName, setFileName] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const processFile = (file: File) => {
    if (file && file.type === "text/csv") {
      setFileName(file.name);
      setUploadStatus('uploading');
      
      // Simulate API upload
      setTimeout(() => {
        setUploadStatus('success');
      }, 2000);
    } else {
      setUploadStatus('error');
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const onButtonClick = () => {
    inputRef.current?.click();
  };

  return (
    <div className="p-6 space-y-6 animate-in fade-in duration-500 max-w-4xl">
      <header className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">Configuración</h2>
        <p className="text-slate-400">Gestiona la base de datos de horarios y preferencias.</p>
      </header>

      {/* CSV Import Section */}
      <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700/50 shadow-lg">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400">
            <Database size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Importar Datos Académicos</h3>
            <p className="text-slate-400 text-sm">Actualiza horarios, grupos y aulas mediante CSV.</p>
          </div>
        </div>

        <div 
          className={`
            relative flex flex-col items-center justify-center w-full h-64 rounded-xl border-2 border-dashed transition-all duration-300
            ${dragActive ? 'border-blue-500 bg-blue-500/10' : 'border-slate-600 bg-slate-900/50 hover:bg-slate-900 hover:border-slate-500'}
            ${uploadStatus === 'success' ? 'border-emerald-500 bg-emerald-500/10' : ''}
          `}
          onDragEnter={handleDrag} 
          onDragLeave={handleDrag} 
          onDragOver={handleDrag} 
          onDrop={handleDrop}
        >
          <input 
            ref={inputRef}
            type="file" 
            accept=".csv"
            className="hidden" 
            onChange={handleChange} 
          />

          {uploadStatus === 'idle' || uploadStatus === 'error' ? (
            <div className="text-center p-6">
              <div className="bg-slate-800 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Upload className="text-slate-400" size={32} />
              </div>
              <p className="text-lg font-medium text-white mb-1">Arrastra tu archivo CSV aquí</p>
              <p className="text-sm text-slate-400 mb-4">o selecciona un archivo de tu ordenador</p>
              <button 
                onClick={onButtonClick}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-colors shadow-lg shadow-blue-500/20"
              >
                Seleccionar Archivo
              </button>
              {uploadStatus === 'error' && (
                <div className="mt-4 flex items-center gap-2 text-rose-400 bg-rose-500/10 px-4 py-2 rounded-lg">
                  <AlertCircle size={16} />
                  <span className="text-sm font-medium">Error: Por favor sube un archivo .csv válido.</span>
                </div>
              )}
            </div>
          ) : uploadStatus === 'uploading' ? (
            <div className="text-center">
              <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-lg font-medium text-white">Procesando {fileName}...</p>
              <p className="text-sm text-slate-400">Esto puede tardar unos segundos.</p>
            </div>
          ) : (
            <div className="text-center">
              <div className="bg-emerald-500 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-emerald-500/20">
                <Check className="text-white" size={32} />
              </div>
              <p className="text-lg font-bold text-white mb-1">¡Importación Completada!</p>
              <p className="text-sm text-slate-400 mb-4">Se han actualizado los horarios correctamente.</p>
              <button 
                onClick={() => { setUploadStatus('idle'); setFileName(null); }}
                className="px-6 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-medium transition-colors"
              >
                Subir otro archivo
              </button>
            </div>
          )}
        </div>
      </div>

      {/* CSV Guide Section */}
      <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700/50 shadow-lg">
        <div className="flex justify-between items-start mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-500/20 rounded-lg text-purple-400">
              <FileText size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Formato Requerido</h3>
              <p className="text-slate-400 text-sm">Asegúrate de que tu CSV siga esta estructura.</p>
            </div>
          </div>
          <button className="flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 font-medium px-4 py-2 rounded-lg hover:bg-slate-700/50 transition-colors">
            <Download size={16} />
            Descargar Plantilla
          </button>
        </div>

        <div className="overflow-x-auto bg-slate-900 rounded-xl border border-slate-700">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-400 uppercase bg-slate-900/50 border-b border-slate-700">
              <tr>
                <th className="px-6 py-3">Día</th>
                <th className="px-6 py-3">Hora Inicio</th>
                <th className="px-6 py-3">Hora Fin</th>
                <th className="px-6 py-3">Asignatura</th>
                <th className="px-6 py-3">Profesor</th>
                <th className="px-6 py-3">Aula</th>
                <th className="px-6 py-3">Grupo</th>
              </tr>
            </thead>
            <tbody className="text-slate-300 divide-y divide-slate-800">
              <tr className="bg-slate-800/30">
                <td className="px-6 py-3 font-medium text-blue-300">Lunes</td>
                <td className="px-6 py-3">09:00</td>
                <td className="px-6 py-3">11:00</td>
                <td className="px-6 py-3">Matemáticas</td>
                <td className="px-6 py-3">Dr. Smith</td>
                <td className="px-6 py-3">A-101</td>
                <td className="px-6 py-3">Ing-2A</td>
              </tr>
              <tr>
                <td className="px-6 py-3 font-medium text-blue-300">Martes</td>
                <td className="px-6 py-3">11:30</td>
                <td className="px-6 py-3">13:30</td>
                <td className="px-6 py-3">Física II</td>
                <td className="px-6 py-3">Dra. Garcia</td>
                <td className="px-6 py-3">Lab-3</td>
                <td className="px-6 py-3">Ing-2A</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs text-slate-500">
          Nota: El sistema reconocerá automáticamente los nuevos grupos y aulas basándose en la información proporcionada en este archivo.
        </p>
      </div>
    </div>
  );
};

export default SettingsView;