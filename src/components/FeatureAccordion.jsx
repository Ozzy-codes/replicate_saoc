import { createSignal, For, Show } from "solid-js"
import style from "../styles/featureAccordion.module.css"

/**
 * Accessible, responsive accordion.
 * props.items: [{ id, label, bulletPointList, content: [{ title, description }] }]
 * props.defaultOpen: index of the panel open on first render (-1 = all closed)
 * props.class: extra class for the wrapper
 */
function FeatureAccordion(props) {
  const [expandedIndex, setExpandedIndex] = createSignal(props.defaultOpen ?? -1)

  const toggle = (index) => {
    setExpandedIndex((prev) => (prev === index ? -1 : index))
  }

  return (
    <section class={`${style.accordion} ${props.class ?? ""}`}>
      <For each={props.items}>
        {(item, index) => {
          const isExpanded = () => expandedIndex() === index()
          const headerId = `accordion-header-${item.id}`
          const panelId = `accordion-panel-${item.id}`

          return (
            <div class={style.item}>
              <h3 class={style.heading}>
                <button
                  id={headerId}
                  type="button"
                  class={style.trigger}
                  aria-expanded={isExpanded()}
                  aria-controls={panelId}
                  onClick={() => toggle(index())}
                >
                  <span>{item.label}</span>
                  <svg
                    class={`${style.chevron} ${isExpanded() ? style.chevronOpen : ""}`}
                    aria-hidden="true"
                    viewBox="0 0 320 512"
                    fill="currentColor"
                  >
                    <path d="M137.4 374.6c12.5 12.5 32.8 12.5 45.3 0l128-128c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L160 306.7 54.6 201.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l128 128z" />
                  </svg>
                </button>
              </h3>

              <div
                id={panelId}
                role="region"
                aria-labelledby={headerId}
                class={`${style.panel} ${isExpanded() ? style.panelOpen : ""}`}
                inert={!isExpanded()}
              >
                <div class={style.panelInner}>
                  <div class={`${style.panelContent} list_spacing`}>
                    <For each={item.content}>
                      {(subSection) => (
                        <Show
                          when={item.bulletPointList}
                          fallback={
                            <p>
                              <b>{subSection.title}:</b> {subSection.description}
                            </p>
                          }
                        >
                          <div>
                            <b>{subSection.title}:</b>
                            <ul class={style.bulletList}>
                              <For each={subSection.description}>
                                {(point) => <li>{point}</li>}
                              </For>
                            </ul>
                          </div>
                        </Show>
                      )}
                    </For>
                  </div>
                </div>
              </div>
            </div>
          )
        }}
      </For>
    </section>
  )
}

export default FeatureAccordion
