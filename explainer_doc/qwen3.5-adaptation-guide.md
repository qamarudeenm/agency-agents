# Adapting Agency-Agents for Qwen 3.5

Qwen 3.5, developed by Alibaba Cloud, is a highly capable open-weight Large Language Model with robust instruction-following capabilities. Because the `agencybot` repository is fundamentally a set of carefully crafted system prompts (Markdown characters), adapting it to Qwen 3.5 revolves around configuring the model's inference environment to accept these files as **System Instructions**.

## Core Strategy: The System Prompt

To successfully port an agent from this repository to Qwen 3.5, you must inject the content of the `.md` file directly into the `system` role message before the `user` interacts with it. Qwen 3.5 respects the system prompt strongly, especially for formatting and behavioral rules.

---

### Method 1: Hugging Face Transformers

If you are running Qwen 3.5 locally using the `transformers` library, you can parse the Markdown file and pass it as the first message.

```python
from transformers import AutoModelForCausalLM, AutoTokenizer
device = "cuda"

# 1. Load your chosen Qwen 3.5 model (e.g., Qwen1.5-7B-Chat or Qwen2.5)
model = AutoModelForCausalLM.from_pretrained("Qwen/Qwen1.5-7B-Chat", device_map="auto")
tokenizer = AutoTokenizer.from_pretrained("Qwen/Qwen1.5-7B-Chat")

# 2. Read the Agent File
def load_agent(filepath.md):
    with open(filepath, "r") as f:
        return f.read()

# E.g., loading the Frontend Developer
agent_prompt = load_agent("agencybot/engineering/engineering-frontend-developer.md")

# 3. Construct the Chat Template
messages = [
    {"role": "system", "content": agent_prompt},
    {"role": "user", "content": "Help me build a responsive React navbar."}
]

text = tokenizer.apply_chat_template(
    messages,
    tokenize=False,
    add_generation_prompt=True
)

model_inputs = tokenizer([text], return_tensors="pt").to(device)

generated_ids = model.generate(
    model_inputs.input_ids,
    max_new_tokens=512
)
generated_ids = [
    output_ids[len(input_ids):] for input_ids, output_ids in zip(model_inputs.input_ids, generated_ids)
]

response = tokenizer.batch_decode(generated_ids, skip_special_tokens=True)[0]
print(response)
```

---

### Method 2: Ollama (Local GUI/CLI)

Ollama is an excellent way to run Qwen locally. You can bake these markdown files directly into customized Qwen models.

1. **Pull Qwen**: `ollama pull qwen:7b-chat` (or whichever version/quantization fits your hardware).
2. **Create a Modelfile**: In the root of your project, create a file named `Modelfile.FrontendDev`.

```text
FROM qwen:7b-chat

# Set parameters (Low temperature for coding precision)
PARAMETER temperature 0.2

# Paste the contents of the agent MD file here
SYSTEM """
[PASTE THE ENTIRE CONTENTS OF engineering-frontend-developer.md HERE]
"""
```

3. **Build the Custom Model**:
   `ollama create Qwen-FrontendDev -f ./Modelfile.FrontendDev`
4. **Run the Specialist**:
   `ollama run Qwen-FrontendDev`

---

## Technical Considerations for Qwen 3.5

*   **Context Window**: Qwen 3.5 generally supports large context windows (up to 32k for intermediate models), which easily accommodates the ~10,000 token system prompts found in this repository.
*   **Instruction Following**: Qwen is highly obedient to constraints. The sections labeled `🚨 Critical Rules You Must Follow` in the templates will be strictly adhered to.
*   **YAML Frontmatter**: When copying the prompt files over, you can freely remove the YAML frontmatter (`--- name: Frontend Developer ... ---`) as it is only metadata formatting used by Anthropic's CLI.
