/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MessageSquare,
  BookOpen,
  Instagram,
  MapPin,
  Mail,
  Sparkles,
  Leaf,
  Phone,
  Heart,
  Calendar,
  Copy,
  Check,
  Share2,
  ArrowRight,
  ExternalLink,
  Globe,
  Settings,
  X,
  Plus,
  Trash2,
  Undo2,
  Eye,
  Sliders,
  Palette,
  CheckCircle2,
  Download
} from 'lucide-react';
import {
  initialBusinessInfo,
  initialLinks,
  weeklySpecial,
  ContactLink,
  BusinessInfo
} from './data';
import FarmgreensLogo from './components/FarmgreensLogo';

// Dynamic Icon Registry
const IconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  MessageSquare,
  BookOpen,
  Instagram,
  MapPin,
  Mail,
  Sparkles,
  Leaf,
  Phone,
  Heart,
  Calendar,
  Globe
};

function RenderIcon({ name, className }: { name: string; className?: string }) {
  const IconComponent = IconMap[name] || Globe;
  return <IconComponent className={className} />;
}

export default function App() {
  // State for customization (Defaults aligned to upload logo colors)
  const [business, setBusiness] = useState<BusinessInfo>(initialBusinessInfo);
  const [links, setLinks] = useState<ContactLink[]>(initialLinks);
  const [primaryColor, setPrimaryColor] = useState('#0B7A44'); // Real Green from logo emblem
  const [accentColor, setAccentColor] = useState('#E52E2A'); // Real Red from "FARM GREENS" banner
  const [bgColor, setBgColor] = useState('#f3f8f4'); // meadow fresh warm cream
  const [fontFamily, setFontFamily] = useState('font-sans');
  const [logoUrl, setLogoUrl] = useState(''); // Empty defaults to beautiful high-fidelity SVG
  const [copiedLink, setCopiedLink] = useState(false);
  const [activeTab, setActiveTab] = useState<'info' | 'links' | 'colors'>('info');
  const [showSettingsMobile, setShowSettingsMobile] = useState(false);
  
  // New link form state
  const [newLinkTitle, setNewLinkTitle] = useState('');
  const [newLinkSubtitle, setNewLinkSubtitle] = useState('');
  const [newLinkUrl, setNewLinkUrl] = useState('');
  const [newLinkIcon, setNewLinkIcon] = useState('Globe');
  const [newLinkPrimary, setNewLinkPrimary] = useState(false);
  const [newLinkVariant, setNewLinkVariant] = useState<'default' | 'accent' | 'dark'>('default');
  const [newLinkCategory, setNewLinkCategory] = useState<'social' | 'contact' | 'location' | 'business'>('business');

  // Success indicator for editing
  const [saveStatus, setSaveStatus] = useState<string | null>(null);

  // Auto-calculated business status (Open vs Closed) based on simple hour logic
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    // Basic schedule checker (mocked to current 2026 UTC time context)
    const d = new Date();
    const hrs = d.getHours();
    if (hrs >= 8 && hrs < 18) {
      setIsOpen(true);
    } else {
      setIsOpen(false);
    }
  }, []);

  // Preset Visual Identities / Brand kit templates
  const applyBrandTemplate = (templateName: string) => {
    if (templateName === 'farmgreens-oficial') {
      setPrimaryColor('#0B7A44'); // Logo Green
      setAccentColor('#E52E2A'); // Logo Red
      setBgColor('#f3f8f4'); // Natural Meadow White
      setFontFamily('font-sans');
    } else if (templateName === 'organic-forest') {
      setPrimaryColor('#166534'); // Forest Green
      setAccentColor('#84cc16'); // Lime
      setBgColor('#fcfdfa'); // Soft organic white
      setFontFamily('font-sans');
    } else if (templateName === 'fresh-mint') {
      setPrimaryColor('#065f46'); // Deep mint
      setAccentColor('#0d9488'); // Dark teal
      setBgColor('#f0fdf4'); // Mint glaze
      setFontFamily('font-sans');
    } else if (templateName === 'golden-sun') {
      setPrimaryColor('#1e3a1e'); // Earth green
      setAccentColor('#d97706'); // Warm Amber
      setBgColor('#fefdf6'); // Sunbeam cream
      setFontFamily('font-sans');
    } else if (templateName === 'minimal-charcoal') {
      setPrimaryColor('#111827'); // Charcoal
      setAccentColor('#4b5563'); // Muted grey
      setBgColor('#f9fafb'); // Paper ice
      setFontFamily('font-sans');
    }
    triggerStatusMessage('Identidade aplicada com sucesso!');
  };

  const triggerStatusMessage = (msg: string) => {
    setSaveStatus(msg);
    setTimeout(() => {
      setSaveStatus(null);
    }, 3000);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    triggerStatusMessage('Link copiado para a área de transferência!');
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleAddLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLinkTitle || !newLinkUrl) {
      triggerStatusMessage('Por favor, preencha Título e URL');
      return;
    }

    const newLink: ContactLink = {
      id: `custom-${Date.now()}`,
      title: newLinkTitle,
      subtitle: newLinkSubtitle || undefined,
      url: newLinkUrl.startsWith('http') ? newLinkUrl : `https://${newLinkUrl}`,
      icon: newLinkIcon,
      primary: newLinkPrimary,
      buttonVariant: newLinkVariant,
      category: newLinkCategory
    };

    setLinks([...links, newLink]);
    setNewLinkTitle('');
    setNewLinkSubtitle('');
    setNewLinkUrl('');
    setNewLinkPrimary(false);
    setNewLinkVariant('default');
    triggerStatusMessage('Link adicionado!');
  };

  const handleDeleteLink = (id: string) => {
    setLinks(links.filter(l => l.id !== id));
    triggerStatusMessage('Link removido');
  };

  const handleReset = () => {
    setBusiness(initialBusinessInfo);
    setLinks(initialLinks);
    setPrimaryColor('#0B7A44');
    setAccentColor('#E52E2A');
    setBgColor('#f3f8f4');
    setLogoUrl('');
    triggerStatusMessage('Configurações redefinidas!');
  };

  return (
    <div className="min-h-screen bg-[#111827] text-gray-100 flex flex-col font-sans selection:bg-emerald-800 selection:text-white" id="main-container">
      
      {/* Upper Status / Header bar */}
      <header className="bg-[#1f2937] border-b border-gray-800 px-6 py-4 flex flex-wrap justify-between items-center gap-4" id="header">
        <div className="flex items-center gap-3">
          <div className="bg-emerald-600/10 p-2 rounded-xl text-emerald-400 border border-emerald-500/20">
            <Leaf className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-white tracking-tight flex items-center gap-2">
              Farmgreens <span className="text-xs bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/20">Aguardando Identidade</span>
            </h1>
            <p className="text-xs text-gray-400">Monte o seu site de links e integre sua marca em tempo real antes de publicarmos.</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={handleCopyLink}
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-4 py-2 rounded-xl transition duration-200"
            id="share-button"
          >
            {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
            {copiedLink ? 'Copiado!' : 'Compartilhar Link'}
          </button>
          <button
            onClick={() => setShowSettingsMobile(!showSettingsMobile)}
            className="md:hidden flex items-center gap-2 bg-gray-800 hover:bg-gray-700 text-white text-xs font-semibold px-4 py-2 rounded-xl transition duration-200"
            id="settings-toggle-mobile"
          >
            <Sliders className="w-3.5 h-3.5" />
            {showSettingsMobile ? 'Ver Site' : 'Ajustar Identidade'}
          </button>
        </div>
      </header>

      {/* Main split dashboard view */}
      <div className="flex-1 flex flex-col md:flex-row" id="split-view">
        
        {/* Left pane: Designer Sandbox (Brand Identity guidelines, custom lists, colors) */}
        <aside 
          className={`w-full md:w-[450px] bg-[#1a2230] border-r border-gray-800 shrink-0 flex flex-col transition-all duration-300 ${
            showSettingsMobile ? 'block' : 'hidden md:block'
          }`}
          id="designer-panel"
        >
          {/* Section banner */}
          <div className="p-6 border-b border-gray-800 bg-[#161f2c]">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest block mb-1">Painel Interativo</span>
            <h2 className="text-base font-semibold text-white">Manual e Paleta Farmgreens</h2>
            <p className="text-xs text-gray-400 mt-1">
              Olá! Preparamos este simulador dinâmico. Você pode alterar as informações abaixo agora ou nos enviar sua identidade visual no chat para que moldemos perfeitamente.
            </p>
          </div>

          {/* Tab Navigation */}
          <div className="flex border-b border-gray-800 text-xs text-center font-medium bg-[#131a24]" id="tab-navigation">
            <button
              onClick={() => setActiveTab('info')}
              className={`flex-1 py-3 border-b-2 transition duration-150 ${
                activeTab === 'info' ? 'border-emerald-500 text-emerald-400 bg-emerald-500/5' : 'border-transparent text-gray-400 hover:text-white'
              }`}
            >
              1. Dados Corporativos
            </button>
            <button
              onClick={() => setActiveTab('colors')}
              className={`flex-1 py-3 border-b-2 transition duration-150 ${
                activeTab === 'colors' ? 'border-emerald-500 text-emerald-400 bg-emerald-500/5' : 'border-transparent text-gray-400 hover:text-white'
              }`}
            >
              2. Cores & Logo
            </button>
            <button
              onClick={() => setActiveTab('links')}
              className={`flex-1 py-3 border-b-2 transition duration-150 ${
                activeTab === 'links' ? 'border-emerald-500 text-emerald-400 bg-emerald-500/5' : 'border-transparent text-gray-400 hover:text-white'
              }`}
            >
              3. Links de Contato ({links.length})
            </button>
          </div>

          {/* Tab Contents */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6" id="tab-content-container">
            
            {/* TAB 1: CORPORATE DATA */}
            {activeTab === 'info' && (
              <div className="space-y-4" id="tab-info">
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-1">Nome da Marca</label>
                  <input
                    type="text"
                    value={business.name}
                    onChange={(e) => setBusiness({ ...business, name: e.target.value })}
                    className="w-full bg-[#111827] border border-gray-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
                    placeholder="Ex: Farmgreens"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-1">Slogan / Chamada Principal</label>
                  <input
                    type="text"
                    value={business.tagline}
                    onChange={(e) => setBusiness({ ...business, tagline: e.target.value })}
                    className="w-full bg-[#111827] border border-gray-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
                    placeholder="Slogan curto e impactante"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-1">Breve Descrição Institucional</label>
                  <textarea
                    rows={3}
                    value={business.description}
                    onChange={(e) => setBusiness({ ...business, description: e.target.value })}
                    className="w-full bg-[#111827] border border-gray-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500 resize-none"
                    placeholder="Descreva seu diferencial..."
                  />
                </div>

                <div className="bg-emerald-950/20 rounded-xl border border-emerald-900/30 p-4 space-y-3">
                  <h4 className="text-xs font-bold text-emerald-400 tracking-wide uppercase flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" /> Informações Rodapé
                  </h4>
                  
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider font-semibold text-gray-400 mb-1">Endereço Principal</label>
                    <input
                      type="text"
                      value={business.address}
                      onChange={(e) => setBusiness({ ...business, address: e.target.value })}
                      className="w-full bg-[#111827] border border-gray-750 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] uppercase tracking-wider font-semibold text-gray-400 mb-1">Telefone Vendas</label>
                      <input
                        type="text"
                        value={business.phone}
                        onChange={(e) => setBusiness({ ...business, phone: e.target.value })}
                        className="w-full bg-[#111827] border border-gray-750 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-wider font-semibold text-gray-400 mb-1">E-mail Principal</label>
                      <input
                        type="text"
                        value={business.email}
                        onChange={(e) => setBusiness({ ...business, email: e.target.value })}
                        className="w-full bg-[#111827] border border-gray-750 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: BRAND COLORS & GRAPHICS */}
            {activeTab === 'colors' && (
              <div className="space-y-5" id="tab-colors">
                <div className="bg-[#111827] rounded-xl p-4 border border-gray-800 space-y-3">
                  <h3 className="text-xs font-semibold text-white flex items-center gap-2 mb-2">
                    <Palette className="w-4 h-4 text-emerald-400" /> Presets de Identidade
                  </h3>
                  <p className="text-xs text-gray-400">Escolha uma estética inicial com um clique:</p>
                  
                  <div className="grid grid-cols-2 gap-2 pt-1" id="presets-grid">
                    <button
                      onClick={() => applyBrandTemplate('farmgreens-oficial')}
                      className="col-span-2 flex items-center justify-between bg-emerald-950/30 hover:bg-emerald-900/40 text-left p-3 rounded-lg border border-emerald-500/25 text-xs transition duration-150 mb-1"
                    >
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded-full bg-[#0B7A44] ring-2 ring-[#E52E2A] ring-offset-2 ring-offset-[#111827]" />
                        <div>
                          <div className="font-bold text-emerald-300">Farmgreens Oficial ⭐</div>
                          <span className="text-[10px] text-gray-400">Estampa idêntica à logo</span>
                        </div>
                      </div>
                      <span className="text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded font-bold uppercase">Recomendado</span>
                    </button>

                    <button
                      onClick={() => applyBrandTemplate('organic-forest')}
                      className="flex items-center gap-2 bg-[#1f2937] hover:bg-gray-800 text-left p-2 rounded-lg border border-gray-700 text-xs transition duration-150"
                    >
                      <div className="w-4 h-4 rounded-full bg-[#166534] ring-2 ring-[#84cc16] ring-offset-2 ring-offset-[#1f2937]" />
                      <div>
                        <div className="font-semibold text-white">Green Forest</div>
                        <span className="text-[9px] text-gray-400">Orgânico Profissional</span>
                      </div>
                    </button>

                    <button
                      onClick={() => applyBrandTemplate('fresh-mint')}
                      className="flex items-center gap-2 bg-[#1f2937] hover:bg-gray-800 text-left p-2 rounded-lg border border-gray-700 text-xs transition duration-150"
                    >
                      <div className="w-4 h-4 rounded-full bg-[#065f46] ring-2 ring-[#0d9488] ring-offset-2 ring-offset-[#1f2937]" />
                      <div>
                        <div className="font-semibold text-white">Fresh Mint</div>
                        <span className="text-[9px] text-gray-400">Clean Hidroponia</span>
                      </div>
                    </button>

                    <button
                      onClick={() => applyBrandTemplate('golden-sun')}
                      className="flex items-center gap-2 bg-[#1f2937] hover:bg-gray-800 text-left p-2 rounded-lg border border-gray-700 text-xs transition duration-150"
                    >
                      <div className="w-4 h-4 rounded-full bg-[#1e3a1e] ring-2 ring-[#d97706] ring-offset-2 ring-offset-[#1f2937]" />
                      <div>
                        <div className="font-semibold text-white">Golden Sun</div>
                        <span className="text-[9px] text-gray-400">Cultivo Superior</span>
                      </div>
                    </button>

                    <button
                      onClick={() => applyBrandTemplate('minimal-charcoal')}
                      className="flex items-center gap-2 bg-[#1f2937] hover:bg-gray-800 text-left p-2 rounded-lg border border-gray-700 text-xs transition duration-150"
                    >
                      <div className="w-4 h-4 rounded-full bg-[#111827] ring-2 ring-[#4b5563] ring-offset-2 ring-offset-[#1f2937]" />
                      <div>
                        <div className="font-semibold text-white">Clean Dark</div>
                        <span className="text-[9px] text-gray-400">Monocromático</span>
                      </div>
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Ajuste Fino de Cores</h3>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-gray-400 mb-1">Cor Primária (Hex)</label>
                      <div className="flex gap-2">
                        <input
                          type="color"
                          value={primaryColor}
                          onChange={(e) => setPrimaryColor(e.target.value)}
                          className="w-10 h-10 border-0 bg-transparent rounded cursor-pointer shrink-0"
                        />
                        <input
                          type="text"
                          value={primaryColor}
                          onChange={(e) => setPrimaryColor(e.target.value)}
                          className="w-full bg-[#111827] border border-gray-700 rounded-lg px-2 text-xs uppercase text-white font-mono"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-400 mb-1">Cor Destaque (Hex)</label>
                      <div className="flex gap-2">
                        <input
                          type="color"
                          value={accentColor}
                          onChange={(e) => setAccentColor(e.target.value)}
                          className="w-10 h-10 border-0 bg-transparent rounded cursor-pointer shrink-0"
                        />
                        <input
                          type="text"
                          value={accentColor}
                          onChange={(e) => setAccentColor(e.target.value)}
                          className="w-full bg-[#111827] border border-gray-700 rounded-lg px-2 text-xs uppercase text-white font-mono"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-400 mb-1">Fundo da Página (Hex)</label>
                    <div className="flex gap-2">
                      <input
                        type="color"
                        value={bgColor}
                        onChange={(e) => setBgColor(e.target.value)}
                        className="w-10 h-10 border-0 bg-transparent rounded cursor-pointer shrink-0"
                      />
                      <input
                        type="text"
                        value={bgColor}
                        onChange={(e) => setBgColor(e.target.value)}
                        className="w-full bg-[#111827] border border-gray-700 rounded-lg px-3 text-xs uppercase text-white font-mono"
                      />
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-800 pt-4">
                  <label className="block text-xs font-semibold text-gray-400 mb-1">Logotipo Personalizado (URL)</label>
                  <input
                    type="text"
                    value={logoUrl}
                    onChange={(e) => setLogoUrl(e.target.value)}
                    className="w-full bg-[#111827] border border-gray-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                    placeholder="https://sua-empresa.com/logo.png"
                  />
                  <span className="text-[10px] text-gray-500 mt-1 block">Insira um link para sua imagem de logo. Deixe em branco para usar o nosso badge ilustrativo natural super premium.</span>
                </div>
              </div>
            )}

            {/* TAB 3: CONTACT LINKS BUILDER */}
            {activeTab === 'links' && (
              <div className="space-y-5" id="tab-links">
                {/* Add new link collapse/form */}
                <form onSubmit={handleAddLink} className="bg-[#111827] rounded-xl p-4 border border-gray-800 space-y-3">
                  <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest block">Novo Botão</span>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] font-semibold text-gray-400 mb-1">Título principal</label>
                      <input
                        type="text"
                        value={newLinkTitle}
                        onChange={(e) => setNewLinkTitle(e.target.value)}
                        className="w-full bg-[#1a2230] border border-gray-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none"
                        placeholder="Ex: Fale Conosco"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-semibold text-gray-400 mb-1">Subtítulo (Opcional)</label>
                      <input
                        type="text"
                        value={newLinkSubtitle}
                        onChange={(e) => setNewLinkSubtitle(e.target.value)}
                        className="w-full bg-[#1a2230] border border-gray-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none"
                        placeholder="Ex: Seg a Sex 9h às 18h"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold text-gray-400 mb-1">URL (Destino)</label>
                    <input
                      type="text"
                      value={newLinkUrl}
                      onChange={(e) => setNewLinkUrl(e.target.value)}
                      className="w-full bg-[#1a2230] border border-gray-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none"
                      placeholder="https://whatsapp.com/..."
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] font-semibold text-gray-400 mb-1">Ícone</label>
                      <select
                        value={newLinkIcon}
                        onChange={(e) => setNewLinkIcon(e.target.value)}
                        className="w-full bg-[#1a2230] border border-gray-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none"
                      >
                        <option value="Globe">Globo (Geral)</option>
                        <option value="MessageSquare">WhatsApp / Conversa</option>
                        <option value="BookOpen">Catálogo / Livro</option>
                        <option value="Instagram">Instagram</option>
                        <option value="MapPin">Mapa / Localização</option>
                        <option value="Mail">E-mail</option>
                        <option value="Phone">Telefone</option>
                        <option value="Heart">Favoritos</option>
                        <option value="Calendar">Agendamento</option>
                        <option value="Sparkles">Estrela / Novidade</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-semibold text-gray-400 mb-1">Estilo do Botão</label>
                      <select
                        value={newLinkVariant}
                        onChange={(e) => setNewLinkVariant(e.target.value as 'default' | 'accent' | 'dark')}
                        className="w-full bg-[#1a2230] border border-gray-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none"
                      >
                        <option value="default">Verde (Logo)</option>
                        <option value="accent">Vermelho (Destaque)</option>
                        <option value="dark">Escuro (Elegante)</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="checkbox"
                      checked={newLinkPrimary}
                      id="newLinkPrimary"
                      onChange={(e) => setNewLinkPrimary(e.target.checked)}
                      className="rounded border-gray-700 text-emerald-600 focus:ring-emerald-500 focus:ring-offset-gray-900 bg-[#1a2230]"
                    />
                    <label htmlFor="newLinkPrimary" className="text-[10px] font-semibold text-gray-400 cursor-pointer">Destacar com estrela & efeito pulsante</label>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs py-2 rounded-lg transition duration-200 flex items-center justify-center gap-1.5"
                  >
                    <Plus className="w-3.5 h-3.5" /> Adicionar na Lista
                  </button>
                </form>

                {/* Edit list of links */}
                <div className="space-y-2">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block">Links Cadastrados</span>
                  
                  <div className="space-y-2" id="links-sortable-list">
                    {links.map((link) => (
                      <div key={link.id} className="flex gap-2 items-center bg-[#111827] p-3 rounded-xl border border-gray-800">
                        <div className="p-2 bg-gray-800 rounded-lg text-emerald-400 shrink-0">
                          <RenderIcon name={link.icon} className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-semibold text-white truncate flex items-center gap-1.5">
                            {link.title}
                            {link.primary && (
                              <span className="text-[8px] bg-amber-500/10 text-amber-500 border border-amber-500/20 px-1 rounded">Destaque</span>
                            )}
                          </div>
                          <span className="text-[9px] text-gray-400 truncate block">{link.subtitle || link.url}</span>
                        </div>
                        
                        <div className="flex flex-col gap-1.5 items-end">
                          <select
                            value={link.buttonVariant || 'default'}
                            onChange={(e) => {
                              const val = e.target.value as 'default' | 'accent' | 'dark';
                              setLinks(links.map(l => l.id === link.id ? { ...l, buttonVariant: val } : l));
                              triggerStatusMessage('Estilo do botão atualizado!');
                            }}
                            className="bg-[#1f2937] text-gray-300 text-[10px] rounded px-1 px-1.5 py-0.5 border border-gray-700 focus:outline-none focus:border-emerald-500"
                          >
                            <option value="default">Verde (Logo)</option>
                            <option value="accent">Vermelho (Destaque)</option>
                            <option value="dark">Escuro (Elegante)</option>
                          </select>
                          <button
                            onClick={() => handleDeleteLink(link.id)}
                            className="text-gray-500 hover:text-red-400 transition"
                            title="Remover Link"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* Designer Panel controls & Reset */}
          <div className="p-4 bg-[#131a24] border-t border-gray-800 flex justify-between items-center text-xs">
            <span className="text-gray-400">Roda 100% no navegador offline</span>
            <button
              onClick={handleReset}
              className="flex items-center gap-1 text-gray-400 hover:text-white border border-gray-800 hover:border-gray-700 rounded-lg px-2.5 py-1.5 transition"
            >
              <Undo2 className="w-3.5 h-3.5" /> Redefinir Modelo
            </button>
          </div>
        </aside>

        {/* Right pane: Mobile device simulation with premium staging */}
        <main className="flex-1 overflow-y-auto px-4 py-8 bg-[#0b0f17] flex justify-center items-start" id="canvas-panel">
          <div className="text-center w-full max-w-md space-y-6">
            
            {/* Simulation Header Badge */}
            <div className="hidden md:flex justify-center items-center gap-2 text-[10px] tracking-widest text-gray-500 font-bold uppercase mb-2">
              <Eye className="w-3 h-3 text-emerald-500 animate-pulse" /> Visualização em Tempo Real (Mobile View)
            </div>

            {/* Simulated Smartphone Container */}
            <motion.div 
              layout
              className="w-full max-w-sm mx-auto shadow-2xl relative rounded-[40px] border-4 border-gray-800 overflow-hidden text-left bg-white text-gray-800 flex flex-col min-h-[720px]"
              style={{ 
                backgroundColor: bgColor,
                borderColor: '#1f2937'
              }}
              id="smartphone-mockup"
            >
              
              {/* Phone Camera Notch notch notch */}
              <div className="w-32 h-4 bg-gray-800 rounded-b-2xl mx-auto absolute top-0 left-1/2 -translate-x-1/2 z-50 flex justify-center items-center">
                <div className="w-2.5 h-2.5 rounded-full bg-gray-900 border border-gray-800 mr-2" />
                <div className="w-8 h-1 rounded bg-gray-900" />
              </div>

              {/* Inside phone screen container */}
              <div className="p-6 pt-10 flex-1 flex flex-col justify-between" id="phone-content">
                
                <div className="space-y-6">
                  {/* Brand Profile Banner */}
                  <div className="text-center space-y-3 pt-4" id="brand-profile">
                    
                    {/* Logo Image / Emblem */}
                    <div className="flex justify-center flex-col items-center">
                      {logoUrl ? (
                        <div 
                          className="w-20 h-20 rounded-full flex items-center justify-center p-0.5 border border-gray-200 shadow-sm transition-all duration-300 overflow-hidden bg-white"
                        >
                          <img 
                            src={logoUrl} 
                            alt={business.name} 
                            className="w-full h-full rounded-full object-cover"
                            referrerPolicy="no-referrer"
                            onError={() => {
                              triggerStatusMessage("Erro ao carregar URL do logotipo. Usando badge padrão.");
                              setLogoUrl('');
                            }}
                          />
                        </div>
                      ) : (
                        <FarmgreensLogo 
                          primaryColor={primaryColor} 
                          accentColor={accentColor} 
                          size={110} 
                          className="hover:scale-105 transition-transform duration-300"
                        />
                      )}

                      {/* Status pill: open vs closed */}
                      <span 
                        className={`text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 mt-2 rounded-full border transition duration-200 ${
                          isOpen 
                            ? 'bg-emerald-500/10 text-emerald-700 border-emerald-500/30' 
                            : 'bg-amber-500/10 text-amber-700 border-amber-500/30'
                        }`}
                      >
                        ● {isOpen ? 'Aberto Para Pedidos' : 'Estufa Fechada'}
                      </span>
                    </div>

                    {/* Metadata Text */}
                    <div className="space-y-1">
                      <h2 
                        className="text-2xl font-bold tracking-tight"
                        style={{ color: primaryColor }}
                      >
                        {business.name}
                      </h2>
                      <p className="text-xs font-semibold text-gray-500 italic max-w-[280px] mx-auto leading-tight">
                        "{business.tagline}"
                      </p>
                      <p className="text-xs text-gray-600 max-w-[260px] mx-auto leading-relaxed pt-1.5">
                        {business.description}
                      </p>
                    </div>
                  </div>

                  {/* Highlights/Banner promo (basket highlight) */}
                  <div 
                    className="p-4 rounded-2xl border transition duration-300 relative overflow-hidden group shadow-sm"
                    style={{ 
                      borderColor: primaryColor + '20',
                      backgroundColor: primaryColor + '08'
                    }}
                    id="weekly-highlight-card"
                  >
                    <div className="absolute top-0 right-0">
                      <span 
                        className="text-[8px] font-bold text-white tracking-wider uppercase px-2.5 py-1 rounded-bl-xl shadow-sm block"
                        style={{ backgroundColor: accentColor }}
                      >
                        {weeklySpecial.badge}
                      </span>
                    </div>

                    <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider block mb-1">Dica de Hoje</span>
                    <h4 className="text-sm font-bold text-gray-900 leading-tight">
                      {weeklySpecial.title}
                    </h4>
                    <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                      {weeklySpecial.description}
                    </p>
                    
                    <div className="mt-3 flex justify-between items-center pt-2 border-t border-dashed border-gray-200">
                      <span className="font-mono text-xs font-bold text-emerald-800">
                        {weeklySpecial.price} <span className="text-[9px] text-gray-400 font-normal">/ cesta</span>
                      </span>
                      <a
                        href={`https://wa.me/5511999998888?text=Olá! Adorei a "${weeklySpecial.title}" do site de links. Tem disponível para entrega hoje?`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs font-bold flex items-center gap-1 hover:underline"
                        style={{ color: primaryColor }}
                      >
                        Pedir Agora <ArrowRight className="w-3 h-3" />
                      </a>
                    </div>
                  </div>

                  {/* Interactive Stagged Contact list buttons */}
                  <div className="space-y-3 pt-2" id="links-preview-container">
                    <AnimatePresence>
                      {links.map((link, index) => {
                        const isFilled = link.buttonVariant === 'accent' || link.buttonVariant === 'dark' || link.buttonVariant === 'default' || link.primary;
                        const bgClr = link.buttonVariant === 'accent' 
                          ? accentColor 
                          : link.buttonVariant === 'dark' 
                            ? '#1e293b' 
                            : link.buttonVariant === 'default' 
                              ? primaryColor 
                              : link.primary 
                                ? primaryColor 
                                : '#ffffff';
                        const textClr = isFilled ? '#ffffff' : '#1f2937';
                        const borderClr = link.buttonVariant === 'accent' 
                          ? accentColor 
                          : link.buttonVariant === 'dark' 
                            ? '#334155' 
                            : link.buttonVariant === 'default' 
                              ? primaryColor 
                              : link.primary 
                                ? primaryColor 
                                : primaryColor + '1F';

                        return (
                          <motion.a
                            href={link.url}
                            key={link.id}
                            target="_blank"
                            rel="noreferrer"
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ delay: index * 0.05, duration: 0.2 }}
                            whileHover={{ scale: 1.01, y: -1 }}
                            whileTap={{ scale: 0.99 }}
                            className="block rounded-2xl p-4 transition-all duration-300 relative overflow-hidden group shadow-sm border"
                            style={{
                              backgroundColor: bgClr,
                              color: textClr,
                              borderColor: borderClr
                            }}
                          >
                            {/* Ambient sparkle element for primary / custom highlighted link */}
                            {link.primary && (
                              <div className="absolute top-0 right-0 p-3 bg-white/5 rounded-bl-3xl">
                                <Sparkles className="w-3 h-3 text-white/40 animate-pulse" />
                              </div>
                            )}

                            <div className="flex items-center gap-3.5 relative z-10">
                              {/* Icon holder container */}
                              <div 
                                className="p-2.5 rounded-xl shrink-0 transition"
                                style={{ 
                                  backgroundColor: isFilled ? 'rgba(255, 255, 255, 0.12)' : primaryColor + '0b',
                                  color: isFilled ? '#ffffff' : primaryColor
                                }}
                              >
                                <RenderIcon name={link.icon} className="w-5 h-5" />
                              </div>

                              {/* Text labels container */}
                              <div className="flex-1 min-w-0">
                                <h3 className="font-bold text-sm tracking-tight flex items-center gap-1">
                                  {link.title}
                                  {!isFilled && (
                                    <ExternalLink className="w-2.5 h-2.5 opacity-0 group-hover:opacity-100 transition duration-150 shrink-0" />
                                  )}
                                </h3>
                                {link.subtitle && (
                                  <p 
                                    className="text-[11px] leading-tight mt-0.5"
                                    style={{ color: isFilled ? 'rgba(255, 255, 255, 0.8)' : '#6b7280' }}
                                  >
                                    {link.subtitle}
                                  </p>
                                )}
                              </div>
                            </div>
                          </motion.a>
                        );
                      })}
                    </AnimatePresence>
                  </div>

                </div>

                {/* Footer segment layout */}
                <div className="pt-8 space-y-4" id="phone-footer">
                  <div className="border-t border-gray-200/60 pt-4 text-center">
                    
                    {/* Schedule schedule schedule */}
                    <div className="bg-[#1f2937]/5 rounded-xl p-3 border border-[#1f2937]/10 space-y-1 text-left">
                      <span className="text-[9px] uppercase tracking-wider font-bold block" style={{ color: primaryColor }}>Horários de Atendimento</span>
                      {business.hours.map((h, i) => (
                        <div key={i} className="flex justify-between text-[11px] text-gray-500 font-mono">
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>

                    {/* Copiable contact and location metadata */}
                    <div className="mt-3 flex justify-center gap-2">
                      <a 
                        href={`tel:${business.phone}`} 
                        className="p-2.5 bg-white border border-gray-200 rounded-full hover:bg-gray-50 transition shadow-sm text-gray-700"
                        title="Deseja Ligar?"
                      >
                        <Phone className="w-3.5 h-3.5" />
                      </a>
                      <a 
                        href={`mailto:${business.email}`} 
                        className="p-2.5 bg-white border border-gray-200 rounded-full hover:bg-gray-50 transition shadow-sm text-gray-700"
                        title="Enviar E-mail"
                      >
                        <Mail className="w-3.5 h-3.5" />
                      </a>
                      <button 
                        onClick={() => {
                          navigator.clipboard.writeText(business.address);
                          triggerStatusMessage('Endereço copiado!');
                        }}
                        className="p-2.5 bg-white border border-gray-200 rounded-full hover:bg-gray-50 transition shadow-sm text-gray-700 font-semibold text-xs flex items-center gap-1"
                        title="Copiar Endereço"
                      >
                        <MapPin className="w-3.5 h-3.5" />
                        <span className="text-[10px]">Copiar Endereço</span>
                      </button>
                    </div>

                    {/* Humble credits of craftsmanship */}
                    <p className="text-[10px] text-gray-400 mt-4 font-mono font-medium tracking-wide">
                      ⚡ Site feito sob medida com Farmgreens
                    </p>
                  </div>
                </div>

              </div>
            </motion.div>

            {/* Quick Helper guidelines */}
            <div className="bg-[#1a2230] p-4 rounded-2xl border border-gray-800 text-left max-w-sm mx-auto space-y-2">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest block">Próximos Passos:</span>
              <p className="text-xs text-gray-400 leading-relaxed">
                1. 💬 Faça upload dos seus arquivos de logo, PDF de catálogo ou imagens no painel.<br />
                2. 🎨 Substitua os textos editando as caixas à esquerda em tempo real.<br />
                3. 🚀 Envie-me a sua marca ou documento e eu atualizo e publico seu site permanentemente!
              </p>
            </div>

          </div>
        </main>

      </div>

      {/* Floating alert notification to represent instant saves */}
      <AnimatePresence>
        {saveStatus && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 bg-emerald-600 text-white font-semibold text-xs py-2.5 px-4 rounded-xl shadow-lg border border-emerald-500/20 flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-200" />
            <span>{saveStatus}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
