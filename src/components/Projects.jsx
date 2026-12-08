import { useState } from 'react'
import { useLang } from '../context/LanguageContext'
import { t } from '../i18n/translations'
import { caseStudy, projects, projectFilters } from '../data/projects'
import SectionHead from './SectionHead'
import './Projects.css'

// Empty screenshot slots are only drawn in `npm run dev`, as a reminder of
// what goes where. The production build leaves them out.
const SHOW_PENDING_IMAGES = import.meta.env.DEV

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
  const [filter, setFilter] = useState('all')

  const inFilter = (p) => filter === 'all' || p.group === filter
  const visible = projects.filter(inFilter)
  const showCase = inFilter(caseStudy)

  return (
    <section id="projects" className="section projects">
      {/* Code background */}
      <pre className="code-bg code-bg--rust" aria-hidden="true">{RUST_CODE}</pre>
      <pre className="code-bg code-bg--java" aria-hidden="true">{JAVA_CODE}</pre>

      <div className="container">
        <SectionHead id="projects" label={tx.label} title={tx.title} />

        <div className="projects__filters reveal d1" role="group" aria-label={tx.label}>
          {projectFilters.map((key) => (
            <button
              key={key}
              type="button"
              className={`projects__filter ${filter === key ? 'is-active' : ''}`}
              aria-pressed={filter === key}
              onClick={() => setFilter(key)}
            >
              {tx.filters[key]}
            </button>
          ))}
        </div>

        {showCase && <CaseStudyCard project={caseStudy} tx={tx} />}

        <div className="projects__grid">
          {visible.map((p) => (
            <ProjectCard key={p.id} project={p} tx={tx} />
          ))}
        </div>

        <div className="projects__more reveal d2">
          <p className="projects__more-text">
            <strong>{tx.moreLead}</strong> {tx.moreText}
          </p>
          <a href="https://github.com/Caspiom" target="_blank" rel="noopener noreferrer" className="btn-ghost">
            {tx.githubCta} ↗
          </a>
        </div>
      </div>
    </section>
  )
}

function CaseStudyCard({ project, tx }) {
  const item = tx.items[project.id]
  return (
    <article className="case-card tick reveal">
      <ProjectImage project={project} tx={tx} className="case-card__media" />
      <div className="case-card__body">
        <div className="case-card__top">
          <Badge kind={project.badge} tx={tx} />
          <span className="hud">{tx.caseTag}</span>
        </div>
        <h3 className="case-card__name">{item.name}</h3>
        <dl className="case-card__facts">
          {['problem', 'solution', 'result'].map((key) => (
            <div key={key} className="case-card__fact">
              <dt className="hud">{tx.caseLabels[key]}</dt>
              <dd className={key === 'result' ? 'is-result' : ''}>{item[key]}</dd>
            </div>
          ))}
        </dl>
        <Tags tags={project.tags} />
        <Links links={project.links} tx={tx} />
      </div>
    </article>
  )
}

function ProjectCard({ project, tx }) {
  const item = tx.items[project.id]
  return (
    <article className="project-card tick reveal">
      <ProjectImage project={project} tx={tx} className="project-card__media" />
      <div className="project-card__body">
        <div className="project-card__top">
          <span className={`hud project-card__group project-card__group--${project.group}`}>
            {tx.groups[project.group]}
          </span>
          <Badge kind={project.badge} tx={tx} />
        </div>
        <h3 className="project-card__name">{item.name}</h3>
        <p className="project-card__desc">{item.summary}</p>
        <Tags tags={project.tags} />
        <Links links={project.links} tx={tx} />
      </div>
    </article>
  )
}

/**
 * The screenshot slot. With an image it renders it; without one it renders a
 * placeholder describing the picture that belongs there, in dev only.
 */
function ProjectImage({ project, tx, className }) {
  if (project.image) {
    return (
      <div className={className}>
        <img src={project.image} alt={tx.items[project.id].name} loading="lazy" />
      </div>
    )
  }
  if (!SHOW_PENDING_IMAGES) return null
  return (
    <div className={`${className} project-media--pending`}>
      <span className="hud hud--accent">{tx.imagePending}</span>
      <span className="project-media__hint">{project.imageHint}</span>
      <code className="project-media__path">public/projects/{project.id}.webp</code>
    </div>
  )
}

function Badge({ kind, tx }) {
  if (!kind) return null
  return <span className={`project-card__badge project-card__badge--${kind}`}>{tx.badges[kind]}</span>
}

function Tags({ tags }) {
  return (
    <div className="project-card__tags">
      {tags.map((tag) => (
        <span key={tag} className="tag">{tag}</span>
      ))}
    </div>
  )
}

function Links({ links, tx }) {
  if (!links.length) return null
  return (
    <div className="project-card__links">
      {links.map((link) => (
        <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="project-link">
          {tx.links[link.kind]} <span aria-hidden="true">↗</span>
        </a>
      ))}
    </div>
  )
}
