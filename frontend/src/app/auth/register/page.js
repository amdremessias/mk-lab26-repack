'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import api from '../../../lib/api';

export default function RegisterPage() {
  const searchParams = useSearchParams();
  const defaultRole = searchParams?.get('role') || 'client';
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', role: defaultRole });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const data = await api.post('/auth/register', form);
      localStorage.setItem('token', data.data.accessToken);
      localStorage.setItem('user', JSON.stringify(data.data.user));
      window.location.href = form.role === 'provider' ? '/dashboard/provider' : '/dashboard/client';
    } catch (err) {
      setError(err.response?.data?.message || err.response?.data?.errors?.[0]?.message || 'Erro ao criar conta');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'radial-gradient(ellipse at center, rgba(99,102,241,0.08) 0%, var(--color-bg) 60%)',
      padding: '24px',
    }}>
      <div style={{ width: '100%', maxWidth: '480px' }}>
        <div className="text-center" style={{ marginBottom: '40px' }}>
          <Link href="/" style={{ textDecoration: 'none' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.5rem' }}>
              <span className="gradient-text">Tech</span>Market
            </span>
          </Link>
          <h1 style={{ fontSize: '1.5rem', marginTop: '24px', marginBottom: '8px' }}>Crie sua conta</h1>
          <p style={{ fontSize: '0.9rem' }}>Gratuito. Sem cartão de crédito.</p>
        </div>

        <div className="card-glass" style={{ padding: '32px', borderRadius: 'var(--radius-xl)' }}>
          {/* Seletor de Tipo */}
          <div style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '24px',
          }}>
            {[
              { role: 'client', label: '🔧 Quero contratar', desc: 'Solicitar serviços' },
              { role: 'provider', label: '⚡ Sou técnico', desc: 'Prestar serviços' },
            ].map((opt) => (
              <button
                key={opt.role}
                type="button"
                onClick={() => setForm({ ...form, role: opt.role })}
                style={{
                  padding: '16px', borderRadius: 'var(--radius-md)', cursor: 'pointer',
                  border: form.role === opt.role
                    ? '2px solid var(--color-primary)'
                    : '1px solid var(--color-border-2)',
                  background: form.role === opt.role
                    ? 'rgba(99,102,241,0.1)' : 'var(--color-bg-2)',
                  color: 'var(--color-text)', textAlign: 'center',
                  transition: 'var(--transition)', fontFamily: 'var(--font-sans)',
                }}
              >
                <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{opt.label}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-3)', marginTop: '4px' }}>{opt.desc}</div>
              </button>
            ))}
          </div>

          {error && (
            <div style={{
              background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)',
              borderRadius: 'var(--radius-md)', padding: '12px 16px',
              color: 'var(--color-danger-light)', fontSize: '0.875rem', marginBottom: '20px',
            }}>
              ⚠️ {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Nome completo</label>
              <input type="text" className="form-input" placeholder="João Silva"
                value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                required id="reg-name" />
            </div>
            <div className="form-group">
              <label className="form-label">E-mail</label>
              <input type="email" className="form-input" placeholder="seu@email.com"
                value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                required id="reg-email" />
            </div>
            {form.role === 'provider' && (
              <div className="form-group">
                <label className="form-label">Telefone / WhatsApp</label>
                <input type="tel" className="form-input" placeholder="(11) 99999-9999"
                  value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  id="reg-phone" />
              </div>
            )}
            <div className="form-group">
              <label className="form-label">Senha</label>
              <input type="password" className="form-input" placeholder="Mínimo 8 caracteres"
                value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
                required minLength={8} id="reg-password" />
              <span className="form-error" style={{ color: 'var(--color-text-3)', fontSize: '0.75rem' }}>
                Deve conter maiúscula, minúscula e número
              </span>
            </div>

            <button type="submit" className="btn btn-primary btn-full" disabled={loading}
              id="reg-submit" style={{ marginTop: '8px' }}>
              {loading ? <span className="spinner" style={{ width: '18px', height: '18px' }} /> : null}
              {loading ? 'Criando conta...' : 'Criar conta gratuita'}
            </button>
          </form>

          <div className="divider" />
          <p style={{ textAlign: 'center', fontSize: '0.875rem', color: 'var(--color-text-2)' }}>
            Já tem uma conta?{' '}
            <Link href="/auth/login" style={{ color: 'var(--color-primary-light)', textDecoration: 'none', fontWeight: 600 }}>
              Entrar
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
