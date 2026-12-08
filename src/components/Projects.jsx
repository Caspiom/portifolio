import { useRef, useCallback } from 'react'
import { useLang } from '../context/LanguageContext'
import { t } from '../i18n/translations'
import SectionHead from './SectionHead'
import './Projects.css'

const MATRIX_CHARS = 'アイウエオカキクケコ0123456789ABCDEF<>{}[]=+*#@!'
const PURPLE = [137, 87, 229]
const TEAL   = [62, 204, 193]

// Order here must match the order of `projects.items` in the translations file:
// the two are zipped by index. `group` drives the labelled domain section each
// card renders under (see GROUP_ORDER / GROUP_LAYOUT below).
const projectMeta = [
  // Client code, so there's no public repo — the card shows a production badge instead.
  { group: 'fullstack', lang: 'Rust',   langColor: '#dea584', tags: ['Rust', 'Axum', 'Power BI', 'Entra ID', 'REST API'], repo: null, badge: 'prodBadge' },
  // AI engineering pillars — public, evaluation-driven work.
  { group: 'ai', lang: 'Python', langColor: '#3572A5', tags: ['Python', 'RAG', 'BM25 + Dense', 'Citations', 'Evals'], repo: 'https://github.com/Caspiom/rag-citacoes-eval' },
  { group: 'ai', lang: 'Python', langColor: '#3572A5', tags: ['Python', 'AI Agents', 'MCP', 'Cost cap', 'Tracing'], repo: 'https://github.com/Caspiom/agente-mcp-tooluse' },
  { group: 'ai', lang: 'Python', langColor: '#3572A5', tags: ['Python', 'RAG', 'Multi-tenant', 'ACL', 'pgvector'], repo: 'https://github.com/Caspiom/rag-multitenant-acl' },
  // Live product with a public source repo.
  { group: 'fullstack', lang: 'Rust',   langColor: '#dea584', tags: ['Rust', 'Tauri', 'Kotlin', 'SQLite', 'Sync'], live: 'https://bookferry.gaspari.dev', repo: 'https://github.com/Caspiom/bookferry', badge: 'liveBadge' },
  // Not deployed yet and the frontend repo is still private, so the card links
  // to the backend repo. The badge states where it actually stands.
  { group: 'fullstack', lang: 'Python', langColor: '#3572A5', tags: ['Python', 'FastAPI', 'Next.js', 'Playwright', 'Docker'], repo: 'https://github.com/Caspiom/Deals-Bot', badge: 'wipBadge' },
  // Client front-end work (React), live in production.
  { group: 'frontend', lang: 'JavaScript', langColor: '#f1e05a', tags: ['React', 'Vite', 'Tailwind', 'Front-end'], live: 'https://www.oticaspaguemenos.com.br/', repo: 'https://github.com/Caspiom/OticaPagueMenos', badge: 'liveBadge' },
  { group: 'frontend', lang: 'JavaScript', langColor: '#f1e05a', tags: ['React', 'Vite', 'Front-end'], live: 'https://designartesgraficas.com.br/', repo: 'https://github.com/Caspiom/GraficaDesignArtes', badge: 'liveBadge' },
  { group: 'systems', lang: 'Java',   langColor: '#b07219', tags: ['Java', 'Spring Boot', 'React', 'Hackathon'], repo: 'https://github.com/Caspiom/HACKATHON-TJBA-2025' },
  { group: 'systems', lang: 'Java',   langColor: '#b07219', tags: ['Java', 'Spring Boot', 'Microservices'], repo: 'https://github.com/Caspiom/eurekaServerMicrosServices' },
  { group: 'systems', lang: 'Python', langColor: '#3572A5', tags: ['Python', 'Machine Learning', 'Math'], repo: 'https://github.com/Caspiom/Neural_Network_From_Scratch' },
  { group: 'systems', lang: 'Python', langColor: '#3572A5', tags: ['Python', 'AI', 'Pathfinding'], repo: 'https://github.com/Caspiom/PacmanIA' },
  { group: 'systems', lang: 'Rust',   langColor: '#dea584', tags: ['Rust', 'CLI', 'Systems'],           repo: 'https://github.com/Caspiom/TodoList' },
  // GitHub reports this repo as HTML because of the packaged build folders; the
  // actual source is main.py.
  { group: 'systems', lang: 'Python', langColor: '#3572A5', tags: ['Google Workspace', 'Admin', 'CLI'], repo: 'https://github.com/Caspiom/Filtro-de-Usu-rios-do-Google-Workspace' },
  { group: 'systems', lang: 'Python', langColor: '#3572A5', tags: ['Python', 'Discord', 'AI'],          repo: 'https://github.com/Caspiom/DiscordBotAi' },
  { group: 'systems', lang: 'Python', langColor: '#3572A5', tags: ['Python', 'Data', 'Automation'],     repo: 'https://github.com/Caspiom/PDF_TO_CSV' },
  { group: 'systems', lang: 'Rust',   langColor: '#dea584', tags: ['Rust', 'Game Dev'],                 repo: 'https://github.com/Caspiom/flappyfox' },
]

// Section order and per-group layout. 'feature' groups use the roomy two-column
// frame; 'grid' uses the compact three-column one. Labels live in translations.
const GROUP_ORDER = ['ai', 'fullstack', 'frontend', 'systems']
const GROUP_LAYOUT = { ai: 'feature', fullstack: 'feature', frontend: 'feature', systems: 'grid' }

const RUST_CODE = `struct Alien {
    x: f32,
    y: f32,
    alive: bool,
}

impl Alien {
    fn new(x: f32, y: f32) -> Self {
        Alien { x, y, alive: true }
    }
}

fn main() {
    let aliens: Vec<Alien> = (0..9)
        .map(|i| Alien::new(i as f32 * 52.0, 80.0))
        .collect();

    for alien in &aliens {
        println!("pos ({:.1}, {:.1})", alien.x, alien.y);
    }
}

fn fibonacci(n: u32) -> u32 {
    match n {
        0 | 1 => n,
        _ => fibonacci(n - 1) + fibonacci(n - 2),
    }
}

struct Player {
    x: f32,
    health: u8,
}

impl Player {
    fn shoot(&self) -> Bullet {
        Bullet { x: self.x, y: 0.0 }
    }
}

struct Bullet { x: f32, y: f32 }

trait Entity {
    fn update(&mut self);
    fn is_alive(&self) -> bool;
}

impl Entity for Alien {
    fn update(&mut self) {
        self.x += 1.0;
    }
    fn is_alive(&self) -> bool {
        self.alive
    }
}`

const JAVA_CODE = `@RestController
@RequestMapping("/api")
public class ApiController {

    @Autowired
    private UserService service;

    @GetMapping("/users")
    public List<User> getAll() {
        return service.findAll();
    }

    @PostMapping("/users")
    public ResponseEntity<User> create(
            @RequestBody @Valid User user) {
        User saved = service.save(user);
        return ResponseEntity.ok(saved);
    }
}

public class NeuralNetwork {
    private final double[][] weights;
    private final int layers;

    public NeuralNetwork(int layers, int nodes) {
        this.layers = layers;
        this.weights = new double[layers][nodes];
    }

    public double activate(double x) {
        return 1.0 / (1.0 + Math.exp(-x));
    }

    public double[] forward(double[] input) {
        double[] out = input;
        for (int l = 0; l < layers; l++) {
            out = applyLayer(out, weights[l]);
        }
        return out;
    }
}

@Entity
@Table(name = "users")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(unique = true)
    private String email;
}`

export default function Projects() {
  const { lang } = useLang()
  const tx = t[lang].projects

  // Each card keeps a stable, continuous number across the whole section.
  let n = 0

  return (
    <section id="projects" className="section projects">
      {/* Code background */}
      <pre className="code-bg code-bg--rust" aria-hidden="true">{RUST_CODE}</pre>
      <pre className="code-bg code-bg--java" aria-hidden="true">{JAVA_CODE}</pre>

      <div className="container">
        <SectionHead id="projects" label={tx.label} title={tx.title} />

        {GROUP_ORDER.map(key => {
          const entries = projectMeta
            .map((meta, i) => ({ meta, i }))
            .filter(x => x.meta.group === key)
          if (!entries.length) return null

          const isFeature = GROUP_LAYOUT[key] === 'feature'

          return (
            <div className="projects__group" key={key}>
              <div className="projects__other-head reveal d1">
                <h3 className="projects__other-title">{tx.groups[key]}</h3>
                <span className="rule rule--dim" />
              </div>
              <div className={isFeature ? 'projects__featured' : 'projects__grid'}>
                {entries.map(({ meta, i }, j) => {
                  n += 1
                  return (
                    <ProjectCard
                      key={i}
                      index={String(n).padStart(2, '0')}
                      item={tx.items[i]}
                      meta={meta}
                      badgeLabel={meta.badge ? tx[meta.badge] : undefined}
                      featured={isFeature}
                      delay={`d${Math.min(j + 2, 7)}`}
                    />
                  )
                })}
              </div>
            </div>
          )
        })}

        <div className="projects__github-cta reveal d2">
          <a href="https://github.com/Caspiom" target="_blank" rel="noopener noreferrer" className="btn-ghost">
            {tx.githubCta}
          </a>
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ index, item, meta, badgeLabel, featured, delay = '' }) {
  const canvasRef  = useRef(null)
  const rafRef     = useRef(null)
  const activeRef  = useRef(false)
  const trailsRef  = useRef([])

  const startMatrix = useCallback(() => {
    if (activeRef.current) return
    activeRef.current = true

    const canvas = canvasRef.current
    if (!canvas) return

    const FONT = 11
    const w = canvas.width  = canvas.offsetWidth
    const h = canvas.height = canvas.offsetHeight
    const cols = Math.floor(w / FONT)
    const count = Math.max(3, Math.floor(cols * 0.18))

    trailsRef.current = Array.from({ length: count }, () => ({
      col:   Math.floor(Math.random() * cols),
      y:     Math.random() * -h * 0.6,
      speed: 1.5 + Math.random() * 2.5,
      len:   4 + Math.floor(Math.random() * 5),
      color: Math.random() < 0.55 ? PURPLE : TEAL,
    }))

    const ctx = canvas.getContext('2d')
    ctx.font = `${FONT}px "JetBrains Mono", monospace`

    const draw = () => {
      if (!activeRef.current) {
        ctx.clearRect(0, 0, w, h)
        return
      }

      ctx.clearRect(0, 0, w, h)

      trailsRef.current.forEach(tr => {
        tr.y += tr.speed
        const [r, g, b] = tr.color

        for (let j = 0; j <= tr.len; j++) {
          const fy = tr.y - j * FONT
          if (fy < 0 || fy > h) continue
          const fade = j === 0 ? 0.85 : Math.max(0, 0.45 - j * 0.08)
          ctx.fillStyle = `rgba(${r},${g},${b},${fade})`
          const ch = MATRIX_CHARS[Math.floor(Math.random() * MATRIX_CHARS.length)]
          ctx.fillText(ch, tr.col * FONT, fy)
        }

        if (tr.y - tr.len * FONT > h) {
          tr.y = -FONT * 2
          tr.col = Math.floor(Math.random() * cols)
          tr.color = Math.random() < 0.55 ? PURPLE : TEAL
        }
      })

      rafRef.current = requestAnimationFrame(draw)
    }

    rafRef.current = requestAnimationFrame(draw)
  }, [])

  const stopMatrix = useCallback(() => {
    activeRef.current = false
    cancelAnimationFrame(rafRef.current)
    const canvas = canvasRef.current
    if (canvas) canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height)
  }, [])

  // Cards without a public repo (client code) render as a plain container so
  // there's no dead link to click.
  const href = meta.live || meta.repo
  const Tag = href ? 'a' : 'div'
  const linkProps = href
    ? { href, target: '_blank', rel: 'noopener noreferrer' }
    : {}

  return (
    <Tag
      {...linkProps}
      className={`project-card tick ${featured ? 'project-card--featured' : ''} ${href ? '' : 'project-card--static'} reveal reveal--scale ${delay}`}
      onMouseEnter={startMatrix}
      onMouseLeave={stopMatrix}
    >
      {/* Matrix rain overlay — activated on hover */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          borderRadius: 'inherit',
          pointerEvents: 'none',
          opacity: 0.35,
        }}
      />

      <div className="project-card__top">
        <span className="project-card__index" aria-hidden="true">{index}</span>
        <span className="rule rule--dim" />
        {meta.badge && (
          <span className={`project-card__badge project-card__badge--${meta.badge.replace('Badge', '')}`}>
            {badgeLabel}
          </span>
        )}
        {href && <span className="project-card__arrow" aria-hidden="true">↗</span>}
      </div>
      <h3 className="project-card__name">{item.name}</h3>
      <p className="project-card__desc">{item.description}</p>
      <div className="project-card__footer">
        <div className="project-card__tags">
          {meta.tags.map(tag => (
            <span key={tag} className="tag">{tag}</span>
          ))}
        </div>
        <div className="project-card__lang">
          <span className="lang-dot" style={{ background: meta.langColor }} />
          <span>{meta.lang}</span>
        </div>
      </div>
    </Tag>
  )
}
