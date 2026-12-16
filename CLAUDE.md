# CLAUDE.md

## Git

- **Preguntar siempre antes de hacer push.** Después de cada cambio se puede commitear, pero el push espera el OK explícito. Un push a `main` despliega a producción: el frontend va por Amplify y el backend (`DEL-backend`) por GitHub Actions a Elastic Beanstalk.
- Los commits no llevan atribución a Claude: nada de `Co-Authored-By` ni menciones a Claude en el mensaje.
