.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1125 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1125 demo
grafico:
	./bin/ara1125 grafico assets/grafico.svg
serve:
	./bin/ara1125 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1125 grafico /tmp/ara1125-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1125-grafico-check.svg
	./bin/ara1125 demo > /dev/null
	./bin/ara1125 plan exemplo/rotina.json > /dev/null
clean:
	rm -rf node_modules __pycache__ tools/__pycache__
